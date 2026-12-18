import {DCLogic, mount} from "./web/runtime.js";

class Component extends DCLogic {
  state = { view: 'list', cur: null, vals: ['', '', '', ''], status: 'wait', bad: -1, hinted: false, solo: false, saved: false, prof: ['alone', 'hint', 'alone'], ai: [], gen: 'idle', panelOpen: true };
  SRC16 = '1.1 Γραμμικά συστήματα · Διαφάνεια 16';
  SRC13 = '1.1 Γραμμικά συστήματα · Διαφάνεια 13';
  componentWillUnmount() { clearTimeout(this.tg); }
  fmt(n) { return String(n).replace('-', '−'); }
  num(text) {
    var s = String(text).replace(/\s+/g, '').replace(',', '.').replace('−', '-');
    if (!s) return null;
    var m = s.match(/^([+-]?\d+(?:\.\d+)?)\/([+-]?\d+(?:\.\d+)?)$/);
    if (m) return Number(m[2]) === 0 ? NaN : Number(m[1]) / Number(m[2]);
    return /^[+-]?\d+(?:\.\d+)?$/.test(s) ? Number(s) : NaN;
  }
  divEx(k, b, c) {
    return { title: 'Διαίρεσε όλη τη γραμμή με το ' + this.fmt(k), op: '÷ ' + (k < 0 ? '(' + this.fmt(k) + ')' : k), src: this.SRC16,
      statement: 'Θέλουμε ο πρώτος μη μηδενικός συντελεστής να γίνει 1. Γράψε τη γραμμή μετά τη διαίρεση.',
      rows: [[0, k, k * b, k * c]], target: 0, ans: [0, 1, b, c],
      lastMsg: 'Τι συμβαίνει στον αριθμό μετά την κάθετη γραμμή;',
      hint: 'Διαίρεσε με το ' + this.fmt(k) + ' κάθε κελί της γραμμής, και αυτό που βρίσκεται μετά την κάθετη γραμμή.' };
  }
  sysEx(title, op, rows, target, ans) {
    return { title: title, op: op, src: this.SRC13, rows: rows, target: target, ans: ans,
      statement: 'Εφάρμοσε την πράξη στη σημειωμένη γραμμή του πίνακα και γράψε τη νέα γραμμή.',
      lastMsg: 'Η γραμμή σου δεν βγαίνει από την πράξη που δήλωσες. Κοίτα το τελευταίο κελί.',
      hint: 'Η πράξη αλλάζει ολόκληρη την εξίσωση, άρα και τον αριθμό μετά την κάθετη γραμμή.' };
  }
  profList() {
    var m = [[1, 2, -1, 4], [2, 5, 1, 13], [-1, 1, 2, 3]];
    return [
      this.divEx(2, -3, 4),
      this.sysEx('Άσκηση 3 · Πρώτο βήμα της απαλοιφής', '(R2) → −2(R1) + (R2)', m, 1, [0, 1, 3, 5]),
      this.sysEx('Άσκηση 3 · Η τρίτη γραμμή', '(R3) → (R1) + (R3)', m, 2, [0, 3, 1, 7])
    ];
  }
  makeAi() {
    function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
    var bs = [-5, -4, -3, -2, 2, 3, 4, 5], out = [];
    out.push({ ex: this.divEx(pick([2, 4, 5]), pick(bs), 1 + Math.floor(Math.random() * 6)), done: null });
    out.push({ ex: this.divEx(pick([-2, -3]), pick(bs), 1 + Math.floor(Math.random() * 6)), done: null });
    var mm = pick([2, 3, -2]), a = pick([2, 3, -1]), b = pick([-2, 1, 2]), c = pick([3, 4, 5]), p = pick([-2, 2, 3]), q = pick([1, 4, 6]);
    var r1 = [1, a, b, c], r2 = [mm, mm * a + 1, mm * b + p, mm * c + q];
    var op = mm > 0 ? '(R2) → −' + mm + '(R1) + (R2)' : '(R2) → ' + (-mm) + '(R1) + (R2)';
    out.push({ ex: this.sysEx('Πρώτο βήμα απαλοιφής σε νέο σύστημα', op, [r1, r2], 1, [0, 1, p, q]), done: null });
    return out;
  }
  item(src, i) { return src === 'prof' ? { ex: this.profList()[i], done: this.state.prof[i] } : this.state.ai[i]; }
  open(src, i) { this.setState({ view: 'solve', cur: { src: src, i: i }, vals: ['', '', '', ''], status: 'wait', bad: -1, hinted: false, saved: false }); }
  nextOpen() {
    var s = this.state, i;
    for (i = 0; i < s.prof.length; i++) if (!s.prof[i] && !(s.cur && s.cur.src === 'prof' && s.cur.i === i)) return { src: 'prof', i: i };
    for (i = 0; i < s.ai.length; i++) if (!s.ai[i].done && !(s.cur && s.cur.src === 'ai' && s.cur.i === i)) return { src: 'ai', i: i };
    return null;
  }
  grade() {
    var s = this.state, e = this.item(s.cur.src, s.cur.i).ex, bad = -1, empty = false;
    for (var i = 0; i < 4; i++) {
      var n = this.num(s.vals[i]);
      if (n === null) { empty = true; break; }
      if (bad < 0 && !(Math.abs(n - e.ans[i]) < 1e-9)) bad = i;
    }
    if (empty) { this.setState({ status: 'empty', bad: -1 }); return; }
    if (bad >= 0) { this.setState({ status: 'wrong', bad: bad }); return; }
    var how = s.hinted ? 'hint' : 'alone', next = { status: 'right', bad: -1 };
    if (s.cur.src === 'prof') { next.prof = s.prof.slice(); next.prof[s.cur.i] = how; }
    else { next.ai = s.ai.map(function (x, j) { return j === s.cur.i ? { ex: x.ex, done: how } : x; }); }
    this.setState(next);
  }
  renderVals0() {
    var self = this, s = this.state;
    function show(c, how) { return c ? how : 'none'; }
    var solving = s.view === 'solve' && s.cur;
    var e = solving ? this.item(s.cur.src, s.cur.i).ex : this.profList()[0];
    var right = s.status === 'right', wrong = s.status === 'wrong';
    function cell(i, label) {
      var marked = wrong && !s.solo && s.bad === i;
      return { v: s.vals[i], label: label, border: marked ? '#C2410C' : '#8D94A0', bg: marked ? '#FFF3EC' : 'var(--hFFFFFF, #FFFFFF)',
        on: function (ev) { var vals = self.state.vals.slice(); vals[i] = ev.target.value; self.setState({ vals: vals, status: self.state.status === 'right' ? 'right' : 'wait', bad: -1 }); } };
    }
    function card(src, i, ex, done) {
      return { n: String(i + 1), title: ex.title, sub: done ? (done === 'hint' ? 'Το έλυσες με υπόδειξη' : 'Το έλυσες χωρίς υπόδειξη') : 'Πράξη: ' + ex.op,
        badgeBg: done ? '#1E8E5A' : 'var(--hECEEF2, #ECEEF2)', badgeFg: done ? '#FFF' : 'var(--h17191D, #17191D)', numInline: show(!done, 'inline'), checkFlex: show(!!done, 'flex'),
        newFlex: show(!done, 'inline-flex'), doneFlex: show(!!done, 'inline-flex'), cta: done ? 'Ξανά' : 'Ξεκίνα', open: function () { self.open(src, i); } };
    }
    var profLeft = s.prof.filter(function (d) { return !d; }).length;
    var aiLeft = s.ai.filter(function (x) { return !x.done; }).length;
    var fbLead = '', fbText = '';
    if (s.status === 'empty') { fbLead = 'Λείπει κάτι.'; fbText = 'Συμπλήρωσε και τα τέσσερα κελιά της γραμμής.'; }
    else if (wrong && s.solo) { fbLead = 'Όχι ακόμη.'; fbText = 'Κάποιο κελί δεν βγαίνει από την πράξη. Δοκίμασε ξανά.'; }
    else if (wrong) { fbLead = 'Όχι ακόμη.'; fbText = s.bad === 3 ? e.lastMsg : 'Η γραμμή σου δεν βγαίνει από την πράξη. Κοίτα το σημειωμένο κελί.'; }
    else if (right) { fbLead = 'Σωστά.'; fbText = 'Η πράξη εφαρμόστηκε σε όλη τη γραμμή, και στα δύο μέλη.'; }
    var nxt = this.nextOpen();
    return {
      listFlex: show(!solving, 'flex'), solveFlex: show(!!solving, 'flex'),
      newBanner: show(profLeft > 0, 'flex'), newText: profLeft === 1 ? '1 νέα άσκηση από τον διδάσκοντα' : profLeft + ' νέες ασκήσεις από τον διδάσκοντα',
      doneBanner: show(profLeft === 0 && aiLeft === 0, 'flex'), genIdle: show(s.gen === 'idle', 'flex'), genBusy: show(s.gen === 'busy', 'flex'),
      sourceUrl:'05-reader.dc.html?lec=1.1&p='+(e.src===this.SRC16?16:13), profItems: this.profList().map(function (ex, i) { return card('prof', i, ex, s.prof[i]); }),
      aiItems: s.ai.map(function (x, i) { return card('ai', i, x.ex, x.done); }), aiSection: show(s.ai.length > 0, 'flex'),
      taughtSub: profLeft === 0 ? 'όλες λυμένες' : (profLeft === 1 ? '1 νέα άσκηση' : profLeft + ' νέες ασκήσεις'),
      byTeacher: show(!!solving && s.cur.src === 'prof', 'flex'), byAi: show(!!solving && s.cur.src === 'ai', 'flex'),
      src: e.src, title: e.title, statement: e.statement, op: e.op,
      rlabFlex: show(e.rows.length > 1, 'flex'), rlabPad: e.rows.length > 1 ? '34px' : '0px', targetLab: 'R' + (e.target + 1),
      rows: e.rows.map(function (r, i) { var tg = e.rows.length > 1 && i === e.target; return { lab: 'R' + (i + 1), labColor: tg ? 'var(--h17191D, #17191D)' : '#7A808A', bg: tg ? 'rgba(255, 213, 79, 0.32)' : 'transparent', cells: r.slice(0, 3).map(function (n) { return { t: self.fmt(n) }; }), rhs: self.fmt(r[3]) }; }),
      inputs: [cell(0, 'Πρώτο κελί'), cell(1, 'Δεύτερο κελί'), cell(2, 'Τρίτο κελί')], last: cell(3, ''),
      answer: e.ans.slice(0, 3).map(function (n) { return { t: self.fmt(n) }; }), answerRhs: this.fmt(e.ans[3]),
      how: s.hinted ? 'Το έλυσες με υπόδειξη.' : 'Το έλυσες χωρίς υπόδειξη.',
      editFlex: show(!right, 'flex'), doneFlex: show(right, 'flex'), helpFlex: show(!right, 'flex'), nextFlex: show(right && !!nxt, 'flex'),
      fbDisplay: show(!!fbLead, 'block'), fbLead: fbLead, fbText: fbText,
      hint: e.hint, hintDisplay: show(s.hinted && !right && !s.solo, 'block'), hintBtn: show(!right && !s.solo && !s.hinted, 'flex'),
      soloStr: s.solo ? 'true' : 'false', soloTrack: s.solo ? 'var(--h17191D, #17191D)' : 'var(--hC9CED6, #C9CED6)', soloKnob: s.solo ? 'flex-end' : 'flex-start',
      savedInline: show(s.saved, 'inline'), unsavedInline: show(!s.saved, 'inline'),
      panelDisplay: show(s.panelOpen, 'flex'), reopenDisplay: show(!s.panelOpen, 'flex'),
      onKey: function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); self.grade(); } },
      check: function () { self.grade(); },
      askHint: function () { self.setState({ hinted: true }); },
      toggleSolo: function () { self.setState({ solo: !self.state.solo }); },
      toggleSave: function () { self.setState({ saved: !self.state.saved }); },
      back: function () { self.setState({ view: 'list', cur: null, status: 'wait', bad: -1 }); },
      next: function () { var n = self.nextOpen(); if (n) self.open(n.src, n.i); },
      generate: function () {
        clearTimeout(self.tg);
        self.setState({ gen: 'busy' });
        self.tg = setTimeout(function () { self.setState({ gen: 'idle', ai: self.state.ai.concat(self.makeAi()) }); }, 1800);
      },
      stopGen: function () { clearTimeout(self.tg); self.setState({ gen: 'idle' }); },
      closePanel: function () { self.setState({ panelOpen: false }); },
      openPanel: function () { self.setState({ panelOpen: true }); }
    };
  }
  appTheme() { try { return localStorage.getItem('app-theme') === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  renderVals() { var v = this.renderVals0(); v.appCls = this.appTheme() === 'dark' ? 'app dark' : 'app'; return v; }
}

await mount(Component, {"$preview":{"width":1440,"height":960}});
