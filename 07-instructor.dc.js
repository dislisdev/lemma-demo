import {DCLogic, mount} from "./web/runtime.js";

class Component extends DCLogic {
  state = { asked: false, pending: false, extra: [], q: '', draft: false, text: 'Διαίρεσε όλη τη γραμμή με το 3 και γράψε τη νέα γραμμή.', level: 'easy', sent: false };
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals0() {
    var self = this, s = this.state;
    function show(c, how) { return c ? how : 'none'; }
    function lv(k) {
      var on = s.level === k;
      return { checked: on ? 'true' : 'false', bg: on ? 'var(--hFFFFFF, #FFFFFF)' : 'transparent', fg: on ? 'var(--h17191D, #17191D)' : 'var(--h454A52, #454A52)', on: function () { self.setState({ level: k }); } };
    }
    return {
      suggestFlex: show(!s.asked, 'flex'), askedFlex: show(s.asked, 'block'), pendingFlex: show(s.asked && s.pending, 'flex'), answerFlex: show(s.asked && !s.pending, 'flex'),
      extra: s.extra.map(function (t) { return { q: t }; }), q: s.q,
      draftFlex: show(s.draft, 'flex'), notSentFlex: show(!s.sent, 'flex'), sentFlex: show(s.sent, 'flex'),
      text: s.text, lv: { easy: lv('easy'), mid: lv('mid'), hard: lv('hard') },
      ask: function () {
        clearTimeout(self.t);
        self.setState({ asked: true, pending: true });
        self.t = setTimeout(function () { self.setState({ pending: false }); }, 1200);
      },
      onQ: function (e) { self.setState({ q: e.target.value }); },
      onQKey: function (e) { if (e.key === 'Enter') { e.preventDefault(); self.sendQ(); } },
      sendQ: function () { self.sendQ(); },
      openDraft: function () { self.setState({ draft: true }); },
      closeDraft: function () { self.setState({ draft: false }); },
      onText: function (e) { self.setState({ text: e.target.value }); },
      approve: function () { self.setState({ sent: true }); },
      undo: function () { self.setState({ sent: false }); }
    };
  }
  sendQ() {
    var t = String(this.state.q).trim();
    if (!t) return;
    this.setState({ q: '', extra: this.state.extra.concat([t]) });
  }
  appTheme() { try { return localStorage.getItem('app-theme') === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  renderVals() { var v = this.renderVals0(); v.appCls = this.appTheme() === 'dark' ? 'app dark' : 'app'; return v; }
}

await mount(Component, {"$preview":{"width":1440,"height":1100}});
