import {DCLogic, mount} from "./web/runtime.js";

class Component extends DCLogic {
  state = { taught: false, done: {}, note: '' };
  bar(n, c) {
    var w = n - c, small = function (v) { return n > 0 && v / n < 0.24; };
    return { c: String(Math.max(c, 0.001)), w: String(Math.max(w, 0.001)), cText: small(c) ? String(c) : c + ' σωστές', wText: small(w) ? String(w) : w + ' λανθασμένες',
      total: c + ' σωστές · ' + w + ' λανθασμένες · ' + n + ' απαντήσεις', aria: c + ' σωστές και ' + w + ' λανθασμένες, από ' + n };
  }
  live() {
    try { var v = JSON.parse(localStorage.getItem('prof-live') || 'null'); if (v && v.r1 && v.r2) return { r1: v.r1, r2: v.r2, real: true }; } catch (e) {}
    return { r1: { n: 24, c: 14 }, r2: { n: 24, c: 21 }, real: false };
  }
  renderVals0() {
    var self = this, s = this.state, L = this.live(), d = L.r2.c - L.r1.c, left = L.r2.n - L.r2.c;
    var list = [
      { k: 'recap', title: 'Δύο λεπτά επανάληψη στην αρχή της 1.3', sub: left > 0 ? 'Η πράξη εφαρμόζεται σε όλη τη γραμμή, και μετά την κάθετη. ' + left + ' απαντήσεις έμειναν λανθασμένες.' : 'Η πράξη εφαρμόζεται σε όλη τη γραμμή, και μετά την κάθετη.', link: 'Στατιστικά', href: '11-instr-stats.dc.html' },
      { k: 'quiz', title: 'Ολοκλήρωσε το κουίζ 1.2', sub: 'Έχεις ετοιμάσει 3 από τις 5 ερωτήσεις.', link: 'Προετοιμασία', href: '07-instructor.dc.html' },
      { k: 'practice', title: 'Ανέβασε ασκήσεις εξάσκησης για την 1.2', sub: 'Οι φοιτητές τις βλέπουν μόλις σημειώσεις την 1.2 ως διδαγμένη.', link: 'Αναθέσεις', href: '09-instr-assignments.dc.html' }
    ];
    var nDone = list.filter(function (t) { return s.done[t.k]; }).length;
    return {
      taughtStr: s.taught ? 'true' : 'false', taughtTrack: s.taught ? '#073B5B' : 'var(--hC9CED6, #C9CED6)', taughtKnob: s.taught ? 'flex-end' : 'flex-start',
      taughtText: s.taught ? 'Σημειώθηκε ως διδαγμένη. Οι ασκήσεις της θα φαίνονται στους φοιτητές μόλις τις ανεβάσεις.' : 'Σημείωσέ τη ως διδαγμένη όταν τελειώσεις, για να ανοίξει η εξάσκησή της στους φοιτητές.',
      sourceTag: L.real ? 'Από τον γύρο που έτρεξες · προσομοίωση' : 'Υποθετικά δεδομένα',
      b1: this.bar(L.r1.n, L.r1.c), b2: this.bar(L.r2.n, L.r2.c),
      delta: d > 0 ? 'Μετά τη συζήτηση ανά δύο: ' + d + ' περισσότερες σωστές απαντήσεις.' : 'Μετά τη συζήτηση η εικόνα δεν άλλαξε.',
      doneCount: nDone + ' από ' + list.length + ' έγιναν',
      todos: list.map(function (t) {
        var on = !!s.done[t.k];
        return { title: t.title, sub: t.sub, link: t.link, href: t.href, checked: on ? 'true' : 'false', checkFlex: on ? 'flex' : 'none', bg: on ? '#073B5B' : 'transparent', line: on ? '#073B5B' : 'var(--hB9C3D3, #B9C3D3)',
          color: on ? 'var(--h5B616B, #5B616B)' : 'var(--h17191D, #17191D)', deco: on ? 'line-through' : 'none', on: function () { var done = Object.assign({}, s.done); done[t.k] = !on; self.setState({ done: done }); } };
      }),
      noteText: s.note, onNote: function (e) { self.setState({ note: e.target.value }); },
      toggleTaught: function () { self.setState({ taught: !s.taught }); }
    };
  }
  appTheme() { try { return localStorage.getItem('app-theme') === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  renderVals() { var v = this.renderVals0(); v.appCls = this.appTheme() === 'dark' ? 'app dark' : 'app'; return v; }
}

await mount(Component, {"$preview":{"width":1440,"height":960}});
