import {DCLogic, mount} from "./web/runtime.js";

class Component extends DCLogic {
  state = { stage: 'ready', n: 0, r1: null, r2: null, left: 120, reveal: false, show: false };
  TOTAL = 24;
  componentWillUnmount() { clearInterval(this.t); }
  bar(n, c) {
    var w = n - c, small = function (v) { return n > 0 && v / n < 0.24; };
    return { c: String(Math.max(c, 0.001)), w: String(Math.max(w, 0.001)), cText: small(c) ? String(c) : c + ' σωστές', wText: small(w) ? String(w) : w + ' λανθασμένες',
      total: c + ' σωστές · ' + w + ' λανθασμένες · ' + n + ' απαντήσεις', aria: c + ' σωστές και ' + w + ' λανθασμένες, από ' + n };
  }
  collect() {
    var self = this;
    clearInterval(this.t);
    this.t = setInterval(function () {
      var n = Math.min(self.TOTAL, self.state.n + 1 + Math.floor(Math.random() * 3));
      self.setState({ n: n });
      if (n >= self.TOTAL) clearInterval(self.t);
    }, 320);
  }
  closeRound() {
    clearInterval(this.t);
    var s = this.state, n = Math.max(s.n, 1);
    if (s.stage === 'a1') { this.setState({ stage: 'first', r1: { n: n, c: Math.round(n * 14 / 24) } }); return; }
    var r2 = { n: n, c: Math.round(n * 21 / 24) };
    try { localStorage.setItem('prof-live', JSON.stringify({ r1: s.r1, r2: r2 })); } catch (e) {}
    this.setState({ stage: 'compare', r2: r2 });
  }
  renderVals0() {
    var self = this, s = this.state;
    function show(c, how) { return c ? how : 'none'; }
    var order = ['ready', 'a1', 'talk', 'a2', 'compare'], labels = ['Ερώτηση', '1η προσπάθεια', 'Συζήτηση ανά δύο', '2η προσπάθεια', 'Σύγκριση'];
    var at = s.stage === 'first' ? 1 : order.indexOf(s.stage);
    var collecting = s.stage === 'a1' || s.stage === 'a2';
    var titles = { ready: 'Έτοιμη για άνοιγμα', a1: 'Πρώτη προσπάθεια · ανοιχτή', first: 'Πρώτη προσπάθεια · έκλεισε', talk: 'Συζήτηση ανά δύο', a2: 'Δεύτερη προσπάθεια · ανοιχτή', compare: 'Σύγκριση των δύο προσπαθειών' };
    var see = {
      ready: ['Τίποτα ακόμη', 'Η ερώτηση δεν έχει ανοίξει.'],
      a1: ['Πρόσκληση: «Ερώτηση στην τάξη»', 'Γράφουν τη νέα γραμμή σε τέσσερα κελιά, όπως στην Εξάσκηση.'],
      first: ['«Η απάντησή σου καταγράφηκε»', 'Περιμένουν. Δεν βλέπουν ακόμη αν ήταν σωστή.'],
      talk: ['«Συζήτησε με τον διπλανό σου»', 'Βλέπουν μόνο τη δική τους γραμμή, όχι των άλλων.'],
      a2: ['«Δοκίμασε ξανά»', 'Μπορούν να κρατήσουν ή να αλλάξουν τη γραμμή τους.'],
      compare: [s.reveal ? 'Η σωστή γραμμή' : '«Ο διδάσκων δείχνει τα αποτελέσματα»', s.reveal ? 'Βλέπουν τη σωστή γραμμή δίπλα στη δική τους.' : 'Βλέπουν τη σύγκριση μόνο αν την προβάλεις.']
    };
    var m = Math.floor(s.left / 60), sec = s.left % 60;
    var r1 = s.r1 || { n: 0, c: 0 }, r2 = s.r2 || { n: 0, c: 0 }, d = r2.c - r1.c;
    return {
      steps: labels.map(function (lab, i) {
        var done = i < at, cur = i === at;
        return { n: String(i + 1), label: lab, current: cur ? 'step' : 'false', numInline: show(!done, 'inline'), checkFlex: show(done, 'flex'),
          bg: cur ? '#073B5B' : done ? 'var(--hE3F4EA, #E3F4EA)' : 'var(--hFFFFFF, #FFFFFF)', fg: cur ? '#FFF' : done ? 'var(--h14633F, #14633F)' : 'var(--h5B616B, #5B616B)', line: cur ? '#073B5B' : done ? 'var(--hE3F4EA, #E3F4EA)' : 'var(--hE1E4E9, #E1E4E9)', text: cur || done ? 'var(--h17191D, #17191D)' : 'var(--h5B616B, #5B616B)' };
      }),
      stageTitle: titles[s.stage], readyFlex: show(s.stage === 'ready', 'flex'), collectFlex: show(collecting, 'flex'), firstFlex: show(s.stage === 'first', 'flex'), talkFlex: show(s.stage === 'talk', 'flex'), compareFlex: show(s.stage === 'compare', 'flex'),
      n: String(s.n), pct: Math.round(100 * s.n / this.TOTAL) + '%', clock: m + ':' + (sec < 10 ? '0' + sec : sec),
      b1: this.bar(r1.n, r1.c), b2: this.bar(r2.n, r2.c),
      delta: d > 0 ? 'Μετά τη συζήτηση: ' + d + ' περισσότερες σωστές απαντήσεις.' : 'Μετά τη συζήτηση η εικόνα δεν άλλαξε.',
      revealFlex: show(s.reveal, 'flex'), revealLabel: s.reveal ? 'Κρύψε τη σωστή γραμμή' : 'Δείξε τη σωστή γραμμή στην τάξη',
      seeTitle: see[s.stage][0], seeText: see[s.stage][1],
      showStr: s.show ? 'true' : 'false', showTrack: s.show ? '#073B5B' : 'var(--hC9CED6, #C9CED6)', showKnob: s.show ? 'flex-end' : 'flex-start',
      showText: s.show ? 'Προβάλλεται η απορία με το απόσπασμα της διαφάνειας 16.' : 'Δεν προβάλλεται. Τη βλέπεις μόνο εσύ.',
      start: function () { self.setState({ stage: 'a1', n: 0, r1: null, r2: null, reveal: false }); self.collect(); },
      close: function () { self.closeRound(); },
      talk: function () {
        clearInterval(self.t);
        self.setState({ stage: 'talk', left: 120 });
        self.t = setInterval(function () { var l = self.state.left - 1; if (l <= 0) { clearInterval(self.t); l = 0; } self.setState({ left: l }); }, 1000);
      },
      second: function () { self.setState({ stage: 'a2', n: 0 }); self.collect(); },
      toggleReveal: function () { self.setState({ reveal: !self.state.reveal }); },
      toggleShow: function () { self.setState({ show: !self.state.show }); },
      reset: function () { clearInterval(self.t); self.setState({ stage: 'ready', n: 0, r1: null, r2: null, reveal: false }); }
    };
  }
  appTheme() { try { return localStorage.getItem('app-theme') === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  renderVals() { var v = this.renderVals0(); v.appCls = this.appTheme() === 'dark' ? 'app dark' : 'app'; return v; }
}

await mount(Component, {"$preview":{"width":1440,"height":960}});
