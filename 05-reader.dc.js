import {DCLogic, mount} from "./web/runtime.js";

class Component extends DCLogic {
  state = { page: 16, sel: true, saved: false };
  go(n) { this.setState({ page: Math.max(1, Math.min(this.course.pages, n)) }); }
  renderVals0() {
    var self = this, s = this.state;
    function show(c, how) { return c ? how : 'none'; }
    var known = this.course.id === "1.1" && s.page === 16, first = Math.max(1, Math.min(this.course.pages - 4, s.page - 2)), thumbs = [];
    for (var n = first; n < first + 5; n++) {
      (function (k) {
        var cur = k === s.page;
        thumbs.push({ image:'./examples/'+self.course.id+'/'+k+'.svg', n: String(k), label: 'Διαφάνεια ' + k, pressed: cur ? 'true' : 'false', weight: cur ? '600' : '400',
          ring: cur ? '0 0 0 2px var(--h17191D, #17191D)' : '0 0 0 1px var(--hE1E4E9, #E1E4E9)', mid: k === 16 ? 'rgba(11, 102, 228, 0.45)' : 'var(--hEEF0F3, #EEF0F3)',
          on: function () { self.go(k); } });
      })(n);
    }
    return {
      page: String(s.page), thumbs, total:this.course.pages, courseName:this.course.id+' '+this.course.title,
      image:'./examples/'+this.course.id+'/'+s.page+'.svg',pdf:'./examples/'+this.course.id+'/'+s.page+'.svg',
      tutor:'02-ai-tutor.dc.html?lec='+this.course.id+'&p='+s.page,
      knownFlex: show(known, 'flex'), otherFlex: show(!known, 'flex'), resumeFlex: show(this.course.id==='1.1' && !known, 'flex'),
      popFlex: show(known && s.sel, 'flex'), selStr: s.sel ? 'true' : 'false',
      selBg: s.sel ? 'rgba(11, 102, 228, 0.08)' : 'transparent', selRing: s.sel ? '0 0 0 2px #0B66E4' : '0 0 0 1px transparent',
      savedStr: s.saved ? 'true' : 'false', savedInline: show(s.saved, 'inline'), unsavedInline: show(!s.saved, 'inline'),
      tip: known ? (s.sel ? 'Επιλεγμένη: Γραμμή 2. Η εξήγηση ανοίγει στον βοηθό και επιστρέφεις εδώ, στην ίδια διαφάνεια.' : 'Πάτησε τη γραμμή που σε δυσκολεύει για να ζητήσεις εξήγηση.') : 'Χρησιμοποίησε τα βέλη για να αλλάξεις διαφάνεια.',
      prev: function () { self.go(self.state.page - 1); },
      next: function () { self.go(self.state.page + 1); },
      goResume: function () { self.go(16); },
      toggleSel: function () { self.setState({ sel: !self.state.sel }); },
      toggleSave: function () { self.setState({ saved: !self.state.saved }); }
    };
  }
  appTheme() { try { return localStorage.getItem('app-theme') === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  renderVals() { var v = this.renderVals0(); v.appCls = this.appTheme() === 'dark' ? 'app dark' : 'app'; return v; }
}

await mount(Component, {"$preview":{"width":1440,"height":960}});
