import {DCLogic, mount} from "./web/runtime.js";

class Component extends DCLogic {
  state = { sel: 'recheck', filter: 'all', approved: false, taught: true, after: 'now',
    rules: { recheck: { grade: 'no', hints: 'yes', share: 'yes' }, practice: { grade: 'no', hints: 'yes', share: 'yes' }, quiz12: { grade: 'yes', hints: 'no', share: 'no' } } };
  seg(group, value, set) {
    var out = {}, self = this;
    Object.keys(group).forEach(function (k) {
      var on = value === k;
      out[k] = { checked: on ? 'true' : 'false', bg: on ? 'var(--hFFFFFF, #FFFFFF)' : 'transparent', fg: on ? 'var(--h17191D, #17191D)' : 'var(--h454A52, #454A52)', on: function () { set(k); } };
    });
    return out;
  }
  data() {
    var ok = this.state.approved;
    return {
      recheck: { group: ok ? 'live' : 'draft', status: ok ? 'Ενεργή' : 'Προς έγκριση', title: 'Ερώτηση επανελέγχου 1.1',
        desc: 'Προσχέδιο από AI μετά το εύρημα του κουίζ 1.1: ίδια δεξιότητα, νέοι αριθμοί. Φτάνει στους φοιτητές μόνο αν την εγκρίνεις.',
        items: ['Διαίρεσε όλη τη γραμμή [0, 3, −6 | 15] με το 3'] },
      practice: { group: 'live', status: 'Ενεργή', title: 'Ασκήσεις εξάσκησης 1.1', desc: 'Οι ασκήσεις που ανέβασες για τη διάλεξη 1.1. Εμφανίζονται στην Εξάσκηση του φοιτητή.',
        items: ['Διαίρεσε όλη τη γραμμή με το 2', 'Άσκηση 3 · Πρώτο βήμα της απαλοιφής', 'Άσκηση 3 · Η τρίτη γραμμή'] },
      quiz12: { group: 'draft', status: 'Σε προετοιμασία', title: 'Κουίζ 1.2', desc: 'Σύντομο κουίζ για την τάξη. Έχεις ετοιμάσει 3 από τις 5 ερωτήσεις.', items: this.quiz.filter(Boolean) },
      quiz11: { group: 'done', status: 'Ολοκληρώθηκε', title: 'Κουίζ 1.1', desc: 'Υποθετικά δεδομένα: 24 απαντήσεις, 16 σωστές και 8 λανθασμένες. Το συχνό λάθος βρίσκεται στα Στατιστικά.', items: [] }
    };
  }
  renderVals0() {
    var self = this, s = this.state, d = this.data(), a = {}, any = false;
    function show(c, how) { return c ? how : 'none'; }
    function colors(g) { return g === 'live' ? ['var(--hE3F4EA, #E3F4EA)', 'var(--h14633F, #14633F)'] : g === 'done' ? ['var(--hECEEF2, #ECEEF2)', 'var(--h454A52, #454A52)'] : ['var(--hE7EEFD, #E7EEFD)', 'var(--h0B4FB3, #0B4FB3)']; }
    Object.keys(d).forEach(function (k) {
      var on = s.filter === 'all' || s.filter === d[k].group, c = colors(d[k].group);
      if (on) any = true;
      a[k] = { display: show(on, 'flex'), status: d[k].status, tagBg: c[0], tagFg: c[1], pressed: s.sel === k ? 'true' : 'false',
        ring: s.sel === k ? '0 0 0 2px #073B5B' : '0 0 0 1px var(--hE6E8EC, #E6E8EC)', open: function () { self.setState({ sel: k }); } };
    });
    var cur = d[s.sel], cc = colors(cur.group), r = s.rules[s.sel];
    function setRule(name) { return function (v) { var rules = Object.assign({}, s.rules); rules[s.sel] = Object.assign({}, rules[s.sel]); rules[s.sel][name] = v; self.setState({ rules: rules }); }; }
    var afterText = { now: 'Ο φοιτητής ζητά νέες ασκήσεις και τις παίρνει αμέσως, μόνο στην ύλη που έχεις σημειώσει ως διδαγμένη.',
      approved: 'Ο φοιτητής παίρνει μόνο ασκήσεις του AI που έχεις ήδη εγκρίνει. Αν δεν υπάρχουν, περιμένει.', none: 'Ο φοιτητής βλέπει ότι τελείωσε. Το AI δεν φτιάχνει νέες ασκήσεις.' };
    return {
      a: a, noneDisplay: show(!any, 'block'),
      cur: { title: cur.title, status: cur.status, desc: cur.desc, tagBg: cc[0], tagFg: cc[1], items: cur.items.map(function (t, i) { return { n: String(i + 1), t: t }; }) },
      sg: { filter: this.seg({ all: 1, draft: 1, live: 1, done: 1 }, s.filter, function (v) { self.setState({ filter: v }); }),
        grade: this.seg({ no: 1, yes: 1 }, r ? r.grade : '', setRule('grade')), hints: this.seg({ yes: 1, no: 1 }, r ? r.hints : '', setRule('hints')), share: this.seg({ yes: 1, no: 1 }, r ? r.share : '', setRule('share')),
        after: this.seg({ now: 1, approved: 1, none: 1 }, s.after, function (v) { self.setState({ after: v }); }) },
      rulesFlex: show(!!r, 'flex'), gradedNote: show(!!r && r.grade === 'yes', 'block'),
      practiceFlex: show(s.sel === 'practice', 'flex'), taughtStr: s.taught ? 'true' : 'false', taughtTrack: s.taught ? '#073B5B' : 'var(--hC9CED6, #C9CED6)', taughtKnob: s.taught ? 'flex-end' : 'flex-start',
      taughtText: s.taught ? 'Οι φοιτητές βλέπουν τις 3 ασκήσεις στην Εξάσκηση.' : 'Κρυφή για τους φοιτητές μέχρι να σημειώσεις την 1.1 ως διδαγμένη.', afterText: afterText[s.after],
      approveFlex: show(s.sel === 'recheck' && !s.approved, 'flex'), tryFlex: show(s.sel === 'recheck' || s.sel === 'practice', 'flex'), contFlex: show(s.sel === 'quiz12', 'flex'), findFlex: show(s.sel === 'quiz11', 'flex'),
      approve: function () { self.setState({ approved: true }); }, toggleTaught: function () { self.setState({ taught: !s.taught }); }
    };
  }
  appTheme() { try { return localStorage.getItem('app-theme') === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  renderVals() { var v = this.renderVals0(); v.appCls = this.appTheme() === 'dark' ? 'app dark' : 'app'; return v; }
}

await mount(Component, {"$preview":{"width":1440,"height":960}});
