import {DCLogic, mount} from "./web/runtime.js";

class Component extends DCLogic {
  state = { chapter: 1, q: '', showAll: false, contentsOpen: true };
  CH = [{id:1,n:4,dot:'#8B6CF6',tint:'#EFEAFE',num:'rgba(139,108,246,.3)'}];
  LEC = [
    { key: 'd11', num: '1.1', title: 'Γραμμικά συστήματα', words: 'γραμμικά συστήματα λύσεις συστημάτων επαυξημένος πίνακας απαλοιφή gauss', right: '16 / 30' },
    { key: 'd12', num: '1.2', title: 'Κλιμακωτές μορφές', words: 'κλιμακωτές μορφές κλιμακωτή μορφή θέσεις οδηγών ελεύθερες μεταβλητές', right: '' },
    { key: 'd13', num: '1.3', title: 'Διανυσματικές εξισώσεις', words: 'διανυσματικές εξισώσεις διανύσματα γραμμικοί συνδυασμοί', right: '' },
    { key: 'd14', num: '1.4', title: 'Η εξίσωση πινάκων', words: 'η εξίσωση πινάκων γινόμενο ax b', right: '' }
  ];
  norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ς/g, 'σ').replace(/διαγωνιοποι/g, 'διαγωνοποι').trim(); }
  renderVals0() {
    const s = this.state, q = this.norm(s.q);
    const all = this.courses.map(c => {
      const l=this.LEC.find(x=>x.num===c.id);
      const n=this.pages[c.id];
      const chapter=Number(c.id.split('.')[0]);
      const color=this.CH.find(h=>h.id===chapter);
      return {...c, chapter, n:c.id, num:c.id, chip:'Διάλεξη '+c.id, key:l?.key,
        right:n ? n+' / '+c.pages : '', tint:color.tint,numColor:color.num,href:'05-reader.dc.html?lec='+c.id,
        progress:n ? 'Διαφάνεια '+n+' / '+c.pages : 'Δεν έχει ανοιχτεί ακόμη',
        matches:this.norm(c.id+' '+c.title+' '+(l?.words||'')).includes(q)};
    });
    const filtered=all.filter(x=>q ? x.matches : x.chapter===s.chapter && (s.chapter!==1 || s.showAll || x.key));
    const vals={q:s.q, p11:this.pages['1.1']||1, position:{}, pct:(this.pages['1.1']||1)*100/30+'%'};
    for (const x of all.filter(x=>x.key)) {
      vals[x.key]=filtered.includes(x)?'flex':'none';
      vals.position[x.key]=x.progress;
    }
    vals.extra=filtered.filter(x=>!x.key);
    vals.emptyDisplay=filtered.length?'none':'block';
    vals.moreDisplay='none';
    vals.showMore=()=>this.setState({showAll:true});
    vals.chapters=this.CH.map(c=>{
      const on=c.id===s.chapter;
      const rows=all.filter(x=>x.chapter===c.id && (c.id!==1 || s.showAll || x.key || q)).map(x=>{
        const current=x.id===this.course.id;
        return {...x,cls:current?'':'hov',bg:current?'var(--hFFFFFF, #FFFFFF)':'transparent',ring:current?'0 0 0 1px var(--hECEEF1, #ECEEF1)':'none', weight:current?'500':'400',fg:current?'var(--h17191D, #17191D)':'var(--h5B616B, #5B616B)'};
      });
      return { label:'Κεφάλαιο '+c.id, count:c.n===1?'1 διάλεξη':c.n+' διαλέξεις',dot:c.dot, pressed:String(on),
        bg:on?'var(--hFFFFFF, #FFFFFF)':'transparent',fg:on?'var(--h17191D, #17191D)':'var(--h454A52, #454A52)',shadow:on?'0 1px 2px rgba(23,25,29,.1)':'none',
        chev:on?'90deg':'0deg',rows,rowsDisplay:on?'flex':'none',moreDisplay:'none',
        pick:()=>this.setState({chapter:c.id,q:''}),more:vals.showMore};
    });
    vals.onQ=e=>this.setState({q:e.target.value});
    vals.panelDisplay=s.contentsOpen?'flex':'none';
    vals.reopenDisplay=s.contentsOpen?'none':'flex';
    vals.closeContents=()=>this.setState({contentsOpen:false});
    vals.openContents=()=>this.setState({contentsOpen:true});
    return vals;
  }
  appTheme() { try { return localStorage.getItem('app-theme') === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  renderVals() { var v = this.renderVals0(); v.appCls = this.appTheme() === 'dark' ? 'app dark' : 'app'; return v; }
}

await mount(Component, {"$preview":{"width":1440,"height":960}});
