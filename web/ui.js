export let page,params,instructor;
export function read(key,fallback) {
  try {return JSON.parse(localStorage.getItem('study:v1:'+key)) ?? fallback} catch {return fallback}
}
export function write(key,value) {
  try {
    localStorage.setItem('study:v1:'+key,JSON.stringify(value));
  } catch {toast('Ο χώρος αποθήκευσης εξαντλήθηκε. Η τελευταία αλλαγή δεν αποθηκεύτηκε.')}
}
export function el(tag,text,cls) {
  const node=document.createElement(tag);
  if (text) node.textContent=text;
  if (cls) node.className=cls;
  return node;
}
export function link(text,href) {
  const a=el('a',text,'action');
  a.href=href;
  return a;
}
export function button(text,run,cls='action') {
  const b=el('button',text,cls);
  b.type='button';
  b.addEventListener('click',run);
  return b;
}
export function toast(text) {
  document.querySelector('.notice')?.remove();
  const msg=el('div',text,'notice');
  msg.setAttribute('role','status');
  document.body.append(msg);
  window.setTimeout(()=>msg.remove(),4300);
}
export function dialog(title,...nodes) {
  const d=el('dialog',null,'local-menu');
  const head=el('div',null,'row');
  head.append(el('strong',title),button('Κλείσιμο',()=>d.close(),'quiet'));
  const box=el('section');
  box.append(head,...nodes);
  d.append(box);
  d.addEventListener('close',()=>d.remove());
  d.addEventListener('click',e=>{if(e.target===d)d.close()});
  (document.querySelector('.app') || document.body).append(d);
  d.showModal();
  return d;
}
export function connect(app) {
  page = location.pathname.split('/').pop().split('.')[0].split('-')[0] || 'Main';
  params = new URLSearchParams(location.search);
  instructor = ['07','08','09','10','11','12','13'].includes(page);

  // Save only user work. Pending requests, recordings and overlays are transient.
  const excluded=['pending','unsure','playing','paused','voiceMenu','rec','recSec','tray','sheet','gen'];
  const persist=!(page==='03' && params.has('preview')) && !['03b','06','08','12','17'].includes(page);
  app.key=page;
  const prev = params.get('lec') || read('current','1.1');
  app.course=app.courses.find(c=>c.id===prev) || app.courses[0];
  const pages=read('pages',{'1.1':16});
  const requested=Number(params.get('p')) || pages[app.course.id] || 1;
  app.slide=Math.max(1,Math.min(app.course.pages,Math.trunc(requested)));
  if(page==='02') app.key+=':'+app.course.id;
  if(persist) Object.assign(app.state, read(app.key,{}));
  app.changed = patch => {
    app.sync?.(patch);
    if(persist) {
      const keep = Object.entries(app.state).filter(([k])=>!excluded.includes(k));
      write(app.key,Object.fromEntries(keep));
    }
  };
}
export function chrome(app) {
  const prof=instructor || (page==='06' && params.has('prof'));
  const profile=document.querySelector('[aria-label="Το προφίλ μου"]');
  if (profile) {
    profile.title='Προφίλ · Αλλαγή ρόλου';
    profile.setAttribute('aria-haspopup','dialog');
    profile.onclick=()=>dialog('Επίδειξη · Δοκιμαστικά δεδομένα',
      el('p','Οι δύο ρόλοι μοιράζονται αυτό το πρόγραμμα περιήγησης. Χρησιμοποίησε δοκιμαστικά στοιχεία.'),
      link('Φοιτητής','Main.dc.html'), link('Καθηγητής','07-instructor.dc.html'),
      link('Δοκιμή · Ολοκληρωμένες ασκήσεις','03b-practice-done.dc.html'),
      link('Ερώτηση στην τάξη · Κινητό','17-live-mobile.dc.html'),
      link('Ρυθμίσεις','06-settings.dc.html'+(prof?'?prof=1':'')));
  }
  const bell=document.querySelector('[aria-label="Ειδοποιήσεις"]');
  if(bell){
    bell.setAttribute('aria-haspopup','dialog');
    bell.setAttribute('aria-expanded','false');
    bell.onclick=()=>dropdown(bell,'notifications','Ειδοποιήσεις',notifications(prof));
  }
  if(prof) {
    const settings=document.querySelector('a[href="06-settings.dc.html"]');
    if(settings) settings.href+='?prof=1';
  }
  if(page==='06') {
    const main=document.querySelector('main')||document.querySelector('.app > div:last-child');
    const palette=el('div',null,'options');
    const choices=el('div',null,'swatches');
    for (const [label,color] of [['Μπλε','#0B66E4'],['Μοβ','#7042E8'],['Πράσινο','#0B7A5E'],['Ροζ','#C73A62']]) {
      const b=button('',()=>{
        write('color',color);
        for (const k of choices.children) k.setAttribute('aria-pressed',String(k===b));
        toast('Αποθηκεύτηκε το χρώμα συνομιλίας.');
      },'swatch');
      b.style.backgroundColor=color;
      b.title=label;
      b.setAttribute('aria-label',label);
      b.setAttribute('aria-pressed',String(read('color','#0B66E4')===color));
      choices.append(b);
    }
    palette.append(el('strong','Χρώμα μηνυμάτων'),choices,link(prof?'Επιστροφή στον καθηγητή':'Επιστροφή στο μάθημα',prof?'07-instructor.dc.html':'Main.dc.html'));
    main.firstElementChild?.append(palette);
  }
}

// A non-modal panel beside its trigger. Keep the next Tab inside the card.
export function dropdown(trigger,kind,title,...nodes){
  const current=document.querySelector('.dropdown');
  const same=current?.previousElementSibling===trigger;
  current?.close();
  if(same)return null;

  const panel=el('section',null,'dropdown '+kind);
  panel.id=kind;
  panel.setAttribute('role','dialog');
  panel.setAttribute('aria-label',title);
  trigger.setAttribute('aria-expanded','true');
  trigger.setAttribute('aria-controls',kind);
  const close=button('×',()=>panel.close(true),'drop-close');
  close.setAttribute('aria-label','Κλείσιμο');
  const heading=el('header');
  heading.append(el('strong',title),close);
  panel.append(heading,...nodes);
  trigger.after(panel);

  const events=new window.AbortController();
  const on=(target,type,fn)=>target.addEventListener(type,fn,{capture:true,signal:events.signal});
  panel.close=restore=>{
    events.abort();
    panel.remove();
    trigger.setAttribute('aria-expanded','false');
    trigger.removeAttribute('aria-controls');
    if(restore)trigger.focus({preventScroll:true});
  };
  function position(){
    const anchor=trigger.getBoundingClientRect();
    const width=document.documentElement.clientWidth||window.innerWidth;
    const height=window.visualViewport?.height||window.innerHeight;
    const below=height-anchor.bottom-22, above=anchor.top-22;
    const up=below<Math.min(panel.scrollHeight,290)&&above>below;
    const left=Math.max(12,Math.min(anchor.right-panel.offsetWidth,width-panel.offsetWidth-12));
    panel.style.left=left+'px';
    panel.style.maxHeight=Math.max(100,up?above:below)+'px';
    panel.style.top=(up?anchor.top-10-panel.offsetHeight:anchor.bottom+10)+'px';
    panel.style.transformOrigin=(anchor.right-left-22)+'px '+(up?'bottom':'top');
  }
  position();
  const outside=e=>{if(!panel.contains(e.target)&&!trigger.contains(e.target))panel.close()};
  on(document,'click',outside);
  on(document,'focusin',outside);
  on(document,'keydown',e=>{
    if(e.key==='Escape'){e.preventDefault();panel.close(true)}
  });
  on(window,'resize',position);
  if(window.visualViewport)on(window.visualViewport,'resize',position);
  on(window,'scroll',e=>{if(!panel.contains(e.target))position()});
  on(window,'pagehide',()=>panel.close());
  return panel;
}

function notifications(prof){
  const feed=el('div',null,'notification-list');
  const practice='03-practice.dc.html';
  const teacher='09-instr-assignments.dc.html';
  const questions=read('questions',[]);
  const tasks=read('homework',[]).filter(t=>t.active&&(t.lecture!=='1.2'||read('13',{}).taught));
  const prefs=read('09',{});
  function add(icon,title,detail,href){
    const row=el(href?'a':'div',null,'notification-row');
    if(href)row.href=href;
    const mark=el('span',null,'notification-icon '+icon);
    mark.setAttribute('aria-hidden','true');
    const paths={
      work:'M8 5H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3 M8 3h8v4H8z M8 14l3 3 5-6',
      message:'M4 17a8 8 0 0 1-1-4v-2a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8v1a8 8 0 0 1-8 8H9l-6 2z M8 10h8 M8 14h5',
      live:'M6 6a9 9 0 0 0 0 12 M18 6a9 9 0 0 1 0 12 M9 9a5 5 0 0 0 0 6 M15 9a5 5 0 0 1 0 6 M12 12v.1'
    };
    mark.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[icon]+'"/></svg>';
    const copy=el('div');
    copy.append(el('strong',title),el('span',detail));
    row.append(mark,copy);
    feed.append(row);
    return copy;
  }
  if(prof){
    for(const q of questions.filter(q=>!q.reply).reverse())
      add('message','Απορία · '+q.lecture+' · Διαφάνεια '+q.page,q.text,'10-instr-questions.dc.html');
    for(const t of tasks.filter(t=>t.submitted&&!t.comment))
      add('work','Νέα υποβολή · '+t.lecture,t.prompt,teacher);
    if(!prefs.approved&&read('07',{}).draft)
      add('work','Επανέλεγχος 1.1','Το προσχέδιο περιμένει την έγκρισή σου.',teacher+'?recheck=1');
  } else {
    const round=read('round',{}).state;
    if(['a1','a2'].includes(round?.stage))
      add('live','Ερώτηση στην τάξη','Ανοιχτή η '+(round.stage==='a1'?'πρώτη':'δεύτερη')+' προσπάθεια.','17-live-mobile.dc.html?paired=1');
    for(const q of questions.filter(q=>q.reply).reverse()){
      const copy=add('message','Απάντηση διδάσκοντα · '+q.lecture,q.reply);
      const ref=el('a',q.text,'notification-ref');
      ref.href='05-reader.dc.html?lec='+q.lecture+'&p='+q.page;
      copy.append(ref);
    }
    const shared=read('10',{}).sent;
    if(shared?.aud==='all')add('message','Απάντηση στο τμήμα · 1.1',shared.text);
    for(const t of tasks.filter(t=>t.comment||!t.submitted))
      add(t.comment?'message':'work',(t.comment?'Σχόλιο καθηγητή':'Νέα ανάθεση')+' · '+t.lecture,
          t.comment||t.prompt,practice+'?list=1');
    if(prefs.taught!==false){
      if(prefs.approved&&!read('recheck',null))
        add('work','Επανέλεγχος 1.1','Ο διδάσκων ενέκρινε μια νέα άσκηση.',practice+'?retry=1');
      const left=read('03',{}).prof?.slice(0,3).filter(x=>!x).length??3;
      if(left)add('work','Εξάσκηση · Γραμμικά συστήματα',
        (left===1?'1 άσκηση':left+' ασκήσεις')+' σε εκκρεμότητα στη διάλεξη 1.1.',practice+'?list=1');
    }
  }
  if(!feed.children.length)feed.append(el('p','Δεν υπάρχουν νέες ειδοποιήσεις.','no-notifications'));
  return feed;
}
