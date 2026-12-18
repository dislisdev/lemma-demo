import {DCLogic, mount} from "./web/runtime.js";

class Component extends DCLogic {
  state = this.load();
  DAYS = [['mon', 'Δευ', 'Δευτέρα'], ['tue', 'Τρι', 'Τρίτη'], ['wed', 'Τετ', 'Τετάρτη'], ['thu', 'Πεμ', 'Πέμπτη'], ['fri', 'Παρ', 'Παρασκευή']];
  load() {
    try { var v = JSON.parse(localStorage.getItem('prof-answer') || 'null'); if (v && v.days) return { days: v.days, hours: v.hours || '' }; } catch (e) {}
    return { days: ['mon', 'wed'], hours: '' };
  }
  save(next) {
    try { localStorage.setItem('prof-answer', JSON.stringify(next)); } catch (e) {}
    this.setState(next);
  }
  seg(group, value, set) {
    var out = {}, self = this;
    Object.keys(group).forEach(function (k) {
      var on = value === k;
      out[k] = { checked: on ? 'true' : 'false', bg: on ? 'var(--hFFFFFF, #FFFFFF)' : 'transparent', fg: on ? 'var(--h17191D, #17191D)' : 'var(--h454A52, #454A52)', on: function () { set(k); } };
    });
    return out;
  }
  renderVals0() {
    var self = this, s = this.state;
    var names = this.DAYS.filter(function (d) { return s.days.indexOf(d[0]) >= 0; }).map(function (d) { return d[2]; });
    var hours = String(s.hours).trim();
    return {
      days: this.DAYS.map(function (d) {
        var on = s.days.indexOf(d[0]) >= 0;
        return { short: d[1], name: d[2], pressed: on ? 'true' : 'false', bg: on ? '#073B5B' : 'var(--hFFFFFF, #FFFFFF)', fg: on ? '#FFF' : 'var(--h17191D, #17191D)', line: on ? '#073B5B' : 'var(--hE1E4E9, #E1E4E9)',
          on: function () { var days = on ? s.days.filter(function (k) { return k !== d[0]; }) : s.days.concat([d[0]]); self.save({ days: days, hours: s.hours }); } };
      }),
      hours: s.hours, onHours: function (e) { self.save({ days: s.days, hours: e.target.value }); },
      preview: names.length ? 'Απαντά: ' + names.join(', ') + ' · ' + (hours || 'ώρες προς επιβεβαίωση') : 'Δεν έχεις δηλώσει πότε απαντάς. Οι απορίες θα περιμένουν.',
      qSub: 'Μαρία · 1.1 · Διαφάνεια 16 · Γραμμή 2 · αναπάντητη'
    };
  }
  appTheme() { try { return localStorage.getItem('app-theme') === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  renderVals() { var v = this.renderVals0(); v.appCls = this.appTheme() === 'dark' ? 'app dark' : 'app'; return v; }
}

await mount(Component, {"$preview":{"width":1440,"height":960}});
