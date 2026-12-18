import {DCLogic, mount} from "./web/runtime.js";

class Component extends DCLogic {
  state = { hyp: 'a' };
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
    return {
      sg: { hyp: this.seg({ a: 1, b: 1 }, s.hyp, function (v) { self.setState({ hyp: v }); }) },
      hypText: s.hyp === 'a' ? 'Παρανόηση: η διαίρεση εφαρμόστηκε στους συντελεστές και όχι σε ολόκληρη την εξίσωση. Τότε το λάθος θα επαναληφθεί με ίδιο τρόπο.' : 'Απροσεξία στην πράξη: ο φοιτητής ξέρει ότι διαιρεί και το δεξί μέλος, αλλά έκανε λάθος στον υπολογισμό. Τότε το λάθος δεν θα έχει σταθερή μορφή.',
      predA: s.hyp === 'a' ? 'block' : 'none', predB: s.hyp === 'b' ? 'block' : 'none'
    };
  }
  appTheme() { try { return localStorage.getItem('app-theme') === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  renderVals() { var v = this.renderVals0(); v.appCls = this.appTheme() === 'dark' ? 'app dark' : 'app'; return v; }
}

await mount(Component, {"$preview":{"width":1440,"height":960}});
