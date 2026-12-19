import {DCLogic, mount} from "./web/runtime.js";

class Component extends DCLogic {
  state = { tab: 'groups', q: '', sel: 'g11', draft: '', sheet: false, shared: false, sent: {}, panelOpen: true };
  INFO = {
    g11: { title: 'Γραμμική Άλγεβρα · Διάλεξη 1.1', sub: '4 μέλη', name: 'Διάλεξη 1.1', sec: 'pinned' },
    gen: { title: 'Γραμμική Άλγεβρα · Γενική συζήτηση', sub: 'Όλο το τμήμα', name: 'Γενική συζήτηση', sec: 'course' },
    g12: { title: 'Γραμμική Άλγεβρα · Διάλεξη 1.2', sub: 'Ομάδα διάλεξης', name: 'Διάλεξη 1.2', sec: 'course' },
    maria: { title: 'Μαρία', sub: 'Προσωπικά μηνύματα', name: 'Μαρία', sec: 'people' },
    nikos: { title: 'Νίκος', sub: 'Προσωπικά μηνύματα', name: 'Νίκος', sec: 'people' },
    eleni: { title: 'Ελένη', sub: 'Προσωπικά μηνύματα', name: 'Ελένη', sec: 'people' },
    q1: { name: 'Γιατί διαιρούμε και το 8 με το 2; Μαρία', sec: 'asked' }
  };
  SECS = { groups: ['pinned', 'course', 'people'], messages: ['people'], questions: ['asked'] };
  norm(t) { return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ς/g, 'σ').trim(); }
  now() { return 'τώρα'; }
  push(msg) {
    var s = this.state, sent = Object.assign({}, s.sent);
    sent[s.sel] = (sent[s.sel] || []).concat([msg]);
    return sent;
  }
  selectConversation(tab,sel) {
    const s=this.state;
    const drafts={...s.drafts,[s.sel]:s.draft};
    this.setState({tab,sel,drafts,draft:drafts[sel]||'',sheet:false,q:''});
  }
  renderVals0() {
    var self = this, s = this.state;
    function show(c, how) { return c ? how : 'none'; }
    var q = this.norm(s.q), secs = this.SECS[s.tab], it = {}, count = {}, any = false;
    Object.keys(this.INFO).forEach(function (id) {
      var info = self.INFO[id], on = secs.indexOf(info.sec) >= 0 && (!q || self.norm(info.name).indexOf(q) >= 0);
      var target = id === 'q1' ? 'g11' : id, active = s.sel === target && id !== 'q1';
      if (on) { count[info.sec] = 1; any = true; }
      it[id] = { display: show(on, 'flex'), bg: active ? 'var(--hEEF0F3, #EEF0F3)' : 'transparent', pressed: active ? 'true' : 'false',
        open: function () { self.selectConversation(info.sec==='people'?'messages':s.tab,target); } };
    });
    var sec = {};
    ['pinned', 'course', 'people', 'asked'].forEach(function (k) { sec[k] = show(!!count[k], 'flex'); });
    sec.teacher = show(s.tab === 'questions' && !q, 'flex');
    function tabv(k) {
      var a = s.tab === k;
      return { sel: a ? 'true' : 'false', bg: a ? 'var(--hFFFFFF, #FFFFFF)' : 'transparent', fg: a ? 'var(--h17191D, #17191D)' : '#E3E5EA', on: function () { self.selectConversation(k,k==='messages'?'maria':'g11'); } };
    }
    var isSc = s.sel === 'g11', info = this.INFO[s.sel], mine = s.sent[s.sel] || [];
    var g11 = s.sent.g11 || [], last = g11.length ? g11[g11.length - 1] : null;
    return {
      it: it, sec: sec, noneDisplay: show(!any, 'block'), q: s.q,
      tabs: { groups: tabv('groups'), messages: tabv('messages'), questions: tabv('questions') },
      lastLine: last ? 'Εσύ: ' + last.text : 'Μαρία: Ναι, μόνο το πρώτο βήμα!', lastTime: last ? last.time : '12:12',
      chatTitle: info.title, chatSub: info.sub,
      scFlex: show(isSc, 'flex'), emptyFlex: show(!isSc && mine.length === 0, 'flex'),
      sentList: mine.map(function (m) { return { text: m.text, time: m.time, cardFlex: show(!!m.card, 'flex') }; }),
      suggestFlex: show(isSc && !s.sheet && !s.shared, 'flex'), sheetFlex: show(isSc && s.sheet, 'flex'),
      sharedFlex: show(s.shared, 'flex'), nExcerpts: s.shared ? '2' : '1',
      ph: isSc ? 'Γράψε στην ομάδα…' : 'Γράψε μήνυμα…', draft: s.draft,
      panelFlex: show(s.panelOpen, 'flex'), reopenFlex: show(!s.panelOpen, 'flex'),
      onQ: function (e) { self.setState({ q: e.target.value }); },
      onDraft: function (e) { self.setState({ draft: e.target.value }); },
      onKey: function (e) { if (e.key === 'Enter') { e.preventDefault(); self.sendText(); } },
      send: function () { self.sendText(); },
      openShare: function () { self.selectConversation('groups','g11'); self.setState({sheet:true}); },
      cancelShare: function () { self.setState({ sheet: false }); },
      confirmShare: function () {
        if (self.state.shared) { self.setState({ sheet: false }); return; }
        self.setState({ sheet: false, shared: true, sent: self.push({ text: 'Το πρώτο βήμα: διαιρούμε και τα δύο μέλη με το 2.', time: self.now(), card: true }) });
      },
      closePanel: function () { self.setState({ panelOpen: false }); },
      openPanel: function () { self.setState({ panelOpen: true }); }
    };
  }
  sendText() {
    var text = String(this.state.draft).trim();
    if (!text) return;
    this.setState({ draft: '', sent: this.push({ text: text, time: this.now(), card: false }) });
  }
  appTheme() { try { return localStorage.getItem('app-theme') === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  renderVals() { var v = this.renderVals0(); v.appCls = this.appTheme() === 'dark' ? 'app dark' : 'app'; return v; }
}

await mount(Component, {"$preview":{"width":1440,"height":960}});
