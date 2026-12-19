import {DCLogic, mount} from "./web/runtime.js";

class Component extends DCLogic {
  state = { why: false, learn: false, solo: false };
  window() {
    var names = { mon: 'Δευτέρα', tue: 'Τρίτη', wed: 'Τετάρτη', thu: 'Πέμπτη', fri: 'Παρασκευή' }, v = { days: ['mon', 'wed'], hours: '' };
    try { var p = JSON.parse(localStorage.getItem('prof-answer') || 'null'); if (p && p.days) v = p; } catch (e) {}
    var list = ['mon', 'tue', 'wed', 'thu', 'fri'].filter(function (k) { return v.days.indexOf(k) >= 0; }).map(function (k) { return names[k]; });
    return list.length ? list.join(', ') + ' · ' + (String(v.hours || '').trim() || 'ώρες προς επιβεβαίωση') : 'Δεν το έχει δηλώσει ακόμη. Στο μεταξύ συνεχίζεις με το υλικό ή τον βοηθό.';
  }
  renderVals0() {
    var self = this, s = this.state;
    return {
      window: this.window(), whyLabel: s.why ? 'Κλείσιμο' : 'Γιατί προτείνεται;', whyStr: s.why ? 'true' : 'false', whyDisplay: s.why ? 'block' : 'none',
      learnStr: s.learn ? 'true' : 'false', learnDisplay: s.learn ? 'block' : 'none',
      soloStr: s.solo ? 'true' : 'false', soloTrack: s.solo ? 'var(--h17191D, #17191D)' : 'var(--hC9CED6, #C9CED6)', soloKnob: s.solo ? 'flex-end' : 'flex-start',
      toggleWhy: function () { self.setState({ why: !s.why }); }, toggleLearn: function () { self.setState({ learn: !s.learn }); }, toggleSolo: function () { self.setState({ solo: !s.solo }); }
    };
  }
  appTheme() { try { return localStorage.getItem('app-theme') === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  renderVals() { var v = this.renderVals0(); v.appCls = this.appTheme() === 'dark' ? 'app dark' : 'app'; return v; }
}

await mount(Component, {"$preview":{"width":1440,"height":960}});
