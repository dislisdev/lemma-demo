import {DCLogic, mount} from "./web/runtime.js";

class Component extends DCLogic {
  state = { sel: 'l11', gone: {tutor:true,practice:true}, own: [], seq: 0 };
  renderVals0() {
    var self = this, s = this.state;
    const folders=this.courses.map(c=>({id:'l'+c.id.replace('.',''), title:c.id+' '+c.title}));
    const f={}, here=s.sel==='l11';
    function word(n) { return n===1?'1 σημείωση':n+' σημειώσεις'; }
    const notes=k=>s.own.filter(o=>o.folder===k);
    const count=k=>notes(k).length+(k==='l11'?Number(!s.gone.tutor)+Number(!s.gone.practice):0);
    for(const {id,title} of folders) {
      const on=s.sel===id;
      f[id]={title,sub:word(count(id)),pressed:String(on),bg:on?'var(--hFFFFFF, #FFFFFF)':'transparent',ring:on?'0 0 0 2px var(--h17191D, #17191D)':'0 0 0 1px transparent',on:()=>this.setState({sel:id})};
    }
    const n=count(s.sel);
    function del(k) { return function () { var g = Object.assign({}, s.gone); g[k] = true; self.setState({ gone: g }); }; }
    return {
      f, otherFolders:Object.values(f).slice(4), curTitle:f[s.sel].title,curSub:word(n),listFlex:n>0 ? 'flex' : 'none', emptyFlex: n === 0 ? 'flex' : 'none',
      n: { tutor: !here || s.gone.tutor ? 'none' : 'flex', practice: !here || s.gone.practice ? 'none' : 'flex' }, del: { tutor: del('tutor'), practice: del('practice') },
      own: notes(s.sel).map(function (o) {
        return { text:o.text, kind:o.kind||'Δική μου σκέψη', href:o.href||('05-reader.dc.html?lec='+s.sel.slice(1).split('').join('.')), on: function (e) { var v = e.target.value; self.setState({ own: self.state.own.map(function (q) { return q.id === o.id ? { ...q, text:v } : q; }) }); },
          del: function () { self.setState({ own: self.state.own.filter(function (q) { return q.id !== o.id; }) }); } };
      }),
      add: function () { self.setState({ seq: s.seq + 1, own: s.own.concat([{ id:s.seq+1, folder:s.sel, text:'' }]) }); }
    };
  }
  appTheme() { try { return localStorage.getItem('app-theme') === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  renderVals() { var v = this.renderVals0(); v.appCls = this.appTheme() === 'dark' ? 'app dark' : 'app'; return v; }
}

await mount(Component, {"$preview":{"width":1440,"height":960}});
