import {DCLogic, mount} from "./web/runtime.js";

class Component extends DCLogic {
  state = { filter: 'open', aud: 'one', text: '', inClass: false, sent: null, need: false };
  seg(group, value, set) {
    var out = {}, self = this;
    Object.keys(group).forEach(function (k) {
      var on = value === k;
      out[k] = { checked: on ? 'true' : 'false', bg: on ? 'var(--hFFFFFF, #FFFFFF)' : 'transparent', fg: on ? 'var(--h17191D, #17191D)' : 'var(--h454A52, #454A52)', on: function () { set(k); } };
    });
    return out;
  }
  window() {
    var names = { mon: 'Δευτέρα', tue: 'Τρίτη', wed: 'Τετάρτη', thu: 'Πέμπτη', fri: 'Παρασκευή' }, v = { days: ['mon', 'wed'], hours: '' };
    try { var p = JSON.parse(localStorage.getItem('prof-answer') || 'null'); if (p && p.days) v = p; } catch (e) {}
    var list = ['mon', 'tue', 'wed', 'thu', 'fri'].filter(function (k) { return v.days.indexOf(k) >= 0; }).map(function (k) { return names[k]; });
    return list.length ? 'Απαντά: ' + list.join(', ') + ' · ' + (String(v.hours || '').trim() || 'ώρες προς επιβεβαίωση') : 'Δεν έχεις δηλώσει πότε απαντάς.';
  }
  renderVals0() {
    var self = this, s = this.state, done = !!s.sent;
    function show(c, how) { return c ? how : 'none'; }
    return {
      sg: { filter: this.seg({ open: 1, all: 1 }, s.filter, function (v) { self.setState({ filter: v }); }), aud: this.seg({ one: 1, all: 1 }, s.aud, function (v) { self.setState({ aud: v }); }) },
      q1Flex: show(s.filter === 'all' || !done, 'flex'), q2Flex: show(s.filter === 'all', 'flex'), emptyDisplay: show(s.filter === 'open' && done, 'block'),
      q1Status: done ? 'Απαντήθηκε' : 'Αναπάντητη', q1TagBg: done ? 'var(--hE3F4EA, #E3F4EA)' : 'var(--hE7EEFD, #E7EEFD)', q1TagFg: done ? 'var(--h14633F, #14633F)' : 'var(--h0B4FB3, #0B4FB3)',
      window: this.window(), text: s.text, needText: show(s.need, 'block'),
      replyFlex: show(!done, 'flex'), sentFlex: show(done, 'flex'), sentText: done ? s.sent.text : '',
      sentMeta: done ? (s.sent.aud === 'one' ? 'Το βλέπει μόνο η Μαρία' : 'Το βλέπει όλο το τμήμα, χωρίς το όνομά της') + (s.sent.inClass ? ' · Προστέθηκε στο σημερινό τμήμα' : '') : '',
      classStr: s.inClass ? 'true' : 'false', classTrack: s.inClass ? '#073B5B' : 'var(--hC9CED6, #C9CED6)', classKnob: s.inClass ? 'flex-end' : 'flex-start',
      onText: function (e) { self.setState({ text: e.target.value, need: false }); },
      toggleClass: function () { self.setState({ inClass: !s.inClass }); },
      send: function () {
        var t = String(self.state.text).trim();
        if (!t) { self.setState({ need: true }); return; }
        self.setState({ sent: { text: t, aud: s.aud, inClass: s.inClass }, need: false });
      },
      undo: function () { self.setState({ sent: null }); }
    };
  }
  appTheme() { try { return localStorage.getItem('app-theme') === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  renderVals() { var v = this.renderVals0(); v.appCls = this.appTheme() === 'dark' ? 'app dark' : 'app'; return v; }
}

await mount(Component, {"$preview":{"width":1440,"height":960}});
