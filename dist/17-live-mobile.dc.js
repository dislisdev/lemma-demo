import {DCLogic, mount} from "./web/runtime.js";

class Component extends DCLogic {
  state = { stage: 'invite', round: 1, vals: ['', '', '', ''], sent: null, need: false };
  ANS = [0, 1, -2, 5];
  componentWillUnmount() { clearTimeout(this.t); }
  num(text) { var t = String(text).replace(/\s+/g, '').replace(',', '.').replace('−', '-'); return /^[+-]?\d+(\.\d+)?$/.test(t) ? Number(t) : null; }
  renderVals0() {
    var self = this, s = this.state;
    function show(c) { return c ? 'flex' : 'none'; }
    function cell(i, label) { return { v: s.vals[i], label: label, on: function (e) { var v = self.state.vals.slice(); v[i] = e.target.value; self.setState({ vals: v, need: false }); } }; }
    var sent = s.sent || ['', '', '', ''], ok = !!s.sent && s.sent.every(function (v, i) { return self.num(v) === self.ANS[i]; });
    var tags = { invite: 'Ζωντανά', answer: s.round === 1 ? '1η προσπάθεια' : '2η προσπάθεια', wait: s.round === 1 ? '1η προσπάθεια' : '2η προσπάθεια', talk: 'Συζήτηση', done: 'Αποτέλεσμα' };
    return {
      stepTag: tags[s.stage], inviteFlex: show(s.stage === 'invite'), answerFlex: show(s.stage === 'answer'), waitFlex: show(s.stage === 'wait'), talkFlex: show(s.stage === 'talk'), doneFlex: show(s.stage === 'done'),
      answerTitle: s.round === 1 ? 'Πρώτη προσπάθεια' : 'Δεύτερη προσπάθεια', needDisplay: s.need ? 'block' : 'none',
      cells: [cell(0, 'Πρώτο κελί'), cell(1, 'Δεύτερο κελί'), cell(2, 'Τρίτο κελί')], last: cell(3, ''),
      mine: ('[ ' + sent.slice(0, 3).join('\u00a0\u00a0\u00a0') + '\u00a0|\u00a0' + sent[3] + ' ]').replace(/-/g, '−'),
      waitText: s.round === 1 ? 'Περίμενε τον διδάσκοντα. Δεν φαίνεται ακόμη αν είναι σωστή.' : 'Ο διδάσκων θα δείξει σε λίγο τη σωστή γραμμή.',
      doneTitle: ok ? 'Σωστά' : 'Όχι ακόμη', doneText: ok ? 'Η πράξη εφαρμόστηκε σε όλη τη γραμμή, και μετά την κάθετη.' : 'Σύγκρινε τη γραμμή σου με τη σωστή. Κοίτα τι έγινε στον αριθμό μετά την κάθετη γραμμή.',
      open: function () { self.setState({ stage: 'answer' }); },
      submit: function () {
        if (self.state.vals.some(function (v) { return self.num(v) === null; })) { self.setState({ need: true }); return; }
        var round = self.state.round;
        self.setState({ stage: 'wait', sent: self.state.vals.slice() });
        clearTimeout(self.t);
        self.t = setTimeout(function () { self.setState({ stage: round === 1 ? 'talk' : 'done' }); }, 2200);
      },
      retry: function () { self.setState({ stage: 'answer', round: 2 }); },
      reset: function () { clearTimeout(self.t); self.setState({ stage: 'invite', round: 1, vals: ['', '', '', ''], sent: null, need: false }); }
    };
  }
  appTheme() { try { return localStorage.getItem('app-theme') === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  renderVals() { var v = this.renderVals0(); v.appCls = this.appTheme() === 'dark' ? 'app dark' : 'app'; return v; }
}

await mount(Component, {"$preview":{"width":390,"height":844}});
