// Small binding layer for the exported design. Only named data paths are accepted.
import {connect, read, write, chrome, page} from './ui.js';
import {study} from './study.js';
import {classroom} from './classroom.js';

const token = /{{\s*([\w.]+)\s*}}/g;
function get(scope, path) {
  let obj = scope;
  for (const key of path.split('.')) {
    if (obj == null || !Object.hasOwn(obj,key)) throw new Error('Missing binding: ' + path);
    obj = obj[key];
  }
  return obj;
}
const fill = (template, data) => template.replace(token, (_, key) => get(data,key) ?? '');
const path = raw => raw.match(/^{{\s*([\w.]+)\s*}}$/)[1];

// Keep the DOM, input selection and focused elements alive between renders.
// List scopes own their children, including nested rows and cells.
function bind(root) {
  const effects = [];
  function visit(node) {
    if (node.nodeType === 3 && node.data.includes('{{')) {
      const raw = node.data;
      effects.push(data => {
        const value = fill(raw,data);
        if (node.data !== value) node.data = value;
        if (node.parentElement?.tagName === 'TEXTAREA' && node.parentElement.value !== value) {
          node.parentElement.value = value;
        }
      });
      return;
    }
    if (node.nodeType !== 1) return;
    if (node.localName === 'sc-for') {
      const key = path(node.getAttribute('list')), alias = node.getAttribute('as');
      const marker = document.createComment(key);
      const rows = [];
      node.replaceWith(marker);
      effects.push(data => {
        const items = get(data,key);
        while (rows.length > items.length) rows.pop().nodes.forEach(n => n.remove());
        items.forEach((value,i) => {
          if (!rows[i]) {
            const frag = document.createDocumentFragment();
            for (const n of node.childNodes) frag.append(n.cloneNode(true));
            const update = bind(frag);
            const nodes = [...frag.childNodes];
            marker.before(frag);
            rows.push({nodes,update});
          }
          rows[i].update({...data, [alias]: value});
        });
      });
      return;
    }
    for (const {name,value} of [...node.attributes]) {
      if (!value.includes('{{')) continue;
      node.removeAttribute(name);
      if (['onclick','onkeydown','onchange'].includes(name)) {
        const key = path(value);
        let fn;
        effects.push(data => {fn = get(data,key)});
        const type = name==='onchange' && node.type!=='file' ? 'input' : name.slice(2);
        const tab=type==='click' && node.getAttribute('role')==='tab';
        node.addEventListener(type,ev=>{
          if(tab)changeTab(ev,node,fn);
          else if(!ev.isComposing||type==='input')fn(ev);
        });
      } else {
        let last;
        effects.push(data => {
          const v = fill(value,data);
          if (name==='value' && node.value!==v) node.value = v;
          if (v !== last) {
            node.setAttribute(name,v);
            last = v;
          }
        });
      }
    }
    for (const child of [...node.childNodes]) visit(child);
  }
  for (const n of [...root.childNodes]) visit(n);
  return data => effects.forEach(run => run(data));
}

export class DCLogic {
  state = {};
  setState(patch) {
    this.state = {...this.state, ...patch};
    this.changed?.(patch);
    this.draw?.();
  }
}

// Separate the labels from the moving background in the browser's snapshots.
const motionAllowed=()=>window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches;
function revealContent(){
  if(!motionAllowed())return;
  document.querySelector('.top + *')?.animate?.([
    {opacity:0,translate:'0 5px'},{opacity:1,translate:'0 0'}
  ],{duration:210,easing:'cubic-bezier(.2,.8,.3,1)'});
}
function navigationMotion(){
  for(const tab of document.querySelectorAll('.top .capsule > *')){
    const label=document.createElement('span');
    label.className='tab-label';
    label.append(...tab.childNodes);
    tab.append(label);
  }
  // Also cover browsers without cross-document transitions.
  if(!('onpagereveal' in window))revealContent();
  else addEventListener('pagereveal',event=>{
    if(!event.viewTransition)revealContent();
  },{once:true});
}

function changeTab(event,node,fn){
  if(node.getAttribute('aria-selected')==='true')return;
  if(document.startViewTransition && motionAllowed()){
    document.startViewTransition(()=>fn(event));
  } else {
    fn(event);
    revealContent();
  }
}

export async function mount(Component, settings) {
  try {
    const courses = [{"id": "1.1", "title": "Γραμμικά συστήματα", "pages": 30}, {"id": "1.2", "title": "Κλιμακωτές μορφές", "pages": 5}, {"id": "1.3", "title": "Διανυσματικές εξισώσεις", "pages": 5}, {"id": "1.4", "title": "Η εξίσωση πινάκων", "pages": 5}];
    const app = new Component();
    app.props = {chat:read('color', settings.chat?.default || '#0B66E4')};
    app.courses = courses;
    const frag = document.getElementById('screen').content.cloneNode(true);
    document.getElementById("screen").remove();
    const refresh = bind(frag);
    connect(app);
    document.body.dataset.screen = page;
    study(app);
    classroom(app);
    app.draw = () => {
      const data = app.renderVals();
      app.decorate?.(data);
      refresh(data);
      app.painted?.();
    };
    app.draw();
    document.body.append(frag);
    navigationMotion();
    chrome(app);
    app.mounted?.();
    addEventListener('pagehide', () => app.componentWillUnmount?.());
    addEventListener('pageshow', event => { if (event.persisted) location.reload(); });
    document.body.dataset.ready = 'true';
  } catch (error) {
    console.error(error);
    const msg = document.createElement('p');
    msg.textContent = 'Η οθόνη δεν φόρτωσε. Κάνε ανανέωση για να δοκιμάσεις ξανά.';
    document.body.append(msg);
    document.body.dataset.ready = 'error';
  }
}
