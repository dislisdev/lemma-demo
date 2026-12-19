import {DCLogic, mount} from "./web/runtime.js";

class Component extends DCLogic {
  state = { n: 0 };
  choose(t) {
    try { localStorage.setItem('app-theme', t); } catch (e) {}
    this.setState({ n: this.state.n + 1 });
  }
  renderVals0() {
    var self = this, cur = this.appTheme();
    function o(k) {
      var on = cur === k;
      return { checked: on ? 'true' : 'false', ring: on ? '0 0 0 2px var(--h17191D, #17191D)' : '0 0 0 1px var(--hE6E8EC, #E6E8EC)', dotLine: on ? '#0B66E4' : 'var(--hB9C3D3, #B9C3D3)', dotBg: on ? '#0B66E4' : 'transparent',
        check: on ? 'flex' : 'none', on: function () { self.choose(k); } };
    }
    return { opt: { light: o('light'), dark: o('dark') } };
  }
  appTheme() { try { return localStorage.getItem('app-theme') === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  renderVals() { var v = this.renderVals0(); v.appCls = this.appTheme() === 'dark' ? 'app dark' : 'app'; return v; }
}

await mount(Component, {"$preview":{"width":1440,"height":960}});
