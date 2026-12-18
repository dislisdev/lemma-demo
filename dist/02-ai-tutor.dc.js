import {DCLogic, mount} from "./web/runtime.js";

class Component extends DCLogic {
  state = { ans: '', status: 'wait', tries: 0, alt: false, saved: false, playing: false, paused: false, msgs: [], pending: false, unsure: false, draft: '', panelOpen: true, tray: [], rec: false, recSec: 0, voiceMenu: false, voiceMode: 'dictate' };
  componentWillUnmount() { clearTimeout(this.t1); clearTimeout(this.t2); clearTimeout(this.t3); clearInterval(this.ti); }
  clock(n) { var m = Math.floor(n / 60), r = n % 60; return m + ':' + (r < 10 ? '0' : '') + r; }
  startRec() {
    var self = this;
    clearInterval(this.ti);
    this.setState({ rec: true, recSec: 0, voiceMenu: false });
    this.ti = setInterval(function () { self.setState({ recSec: self.state.recSec + 1 }); }, 1000);
  }
  stopRec(keep) {
    clearInterval(this.ti);
    var next = { rec: false, recSec: 0 };
    if (keep) {
      var name = this.state.voiceMode === 'note' ? 'Φωνητικό μήνυμα' : 'Υπαγόρευση';
      next.tray = this.state.tray.concat([{ kind: 'voice', label: name + ' · ' + this.clock(Math.max(1, this.state.recSec)) }]).slice(-3);
    }
    this.setState(next);
  }
  icons(kind) { return { micIcon: kind === 'voice' ? 'flex' : 'none', imgIcon: kind === 'image' ? 'flex' : 'none', fileIcon: kind === 'doc' ? 'flex' : 'none' }; }
  value(text) {
    var s = String(text).replace(/\s+/g, '').replace(',', '.');
    if (!s) return null;
    var m = s.match(/^([+-]?\d+(?:\.\d+)?)\/([+-]?\d+(?:\.\d+)?)$/);
    if (m) return Number(m[2]) === 0 ? NaN : Number(m[1]) / Number(m[2]);
    if (/^[+-]?\d+(?:\.\d+)?$/.test(s)) return Number(s);
    return NaN;
  }
  grade(text) {
    var v = this.value(text);
    if (v === null) return;
    if (Math.abs(v - 4) < 1e-9) this.setState({ status: 'right', ans: '4', playing: false, paused: false });
    else this.setState({ status: 'wrong', tries: this.state.tries + 1 });
  }
  renderVals0() {
    var self = this, s = this.state;
    var right = s.status === 'right', wrong = s.status === 'wrong';
    function show(c, how) { return c ? how : 'none'; }
    return {
      chat: this.props.chat ?? '#0B66E4',
      nbClass: (s.playing ? 'play' : '') + (s.paused ? ' paused' : '') + (right ? ' done' : ''),
      ans: s.ans, draft: s.draft,
      msgs: s.msgs.map(function (m) {
        var chips = (m.chips || []).map(function (c) { return Object.assign({ label: c.label }, self.icons(c.kind)); });
        return { text: m.text, textDisplay: show(!!m.text, 'inline'), chips: chips, chipsDisplay: show(chips.length > 0, 'flex') };
      }),
      tray: s.tray.map(function (t, i) {
        return Object.assign({ label: t.label, remove: function () { self.setState({ tray: self.state.tray.filter(function (x, j) { return j !== i; }) }); } }, self.icons(t.kind));
      }),
      trayDisplay: show(s.tray.length > 0, 'flex'),
      typeRow: show(!s.rec, 'flex'), recRow: show(s.rec, 'flex'), recTime: this.clock(s.recSec),
      micIdle: show(!s.rec, 'flex'), micStop: show(s.rec, 'flex'), micCls: s.rec ? 'rec' : 'ghost',
      micBg: s.rec ? '#D92D20' : 'transparent', micFg: s.rec ? '#FFF' : 'var(--h17191D, #17191D)',
      micLabel: s.rec ? 'Τέλος ηχογράφησης' : 'Φωνητική ερώτηση', recStr: s.rec ? 'true' : 'false',
      menuDisplay: show(s.voiceMenu, 'flex'), menuBack: show(s.voiceMenu, 'block'), menuOpen: s.voiceMenu ? 'true' : 'false',
      dictateChecked: s.voiceMode === 'dictate' ? 'true' : 'false', noteChecked: s.voiceMode === 'note' ? 'true' : 'false',
      dictateFlag: show(s.voiceMode === 'dictate', 'flex'), noteFlag: show(s.voiceMode === 'note', 'flex'),
      toggleRec: function () { if (self.state.rec) self.stopRec(true); else self.startRec(); },
      cancelRec: function () { self.stopRec(false); },
      toggleVoiceMenu: function () { self.setState({ voiceMenu: !self.state.voiceMenu }); },
      closeVoiceMenu: function () { self.setState({ voiceMenu: false }); },
      pickDictate: function () { self.setState({ voiceMode: 'dictate', voiceMenu: false }); },
      pickNote: function () { self.setState({ voiceMode: 'note', voiceMenu: false }); },
      onFile: function (e) {
        var fs = e.target.files, add = [];
        for (var i = 0; fs && i < fs.length && i < 3; i++) add.push({ kind: fs[i].type && fs[i].type.indexOf('image/') === 0 ? 'image' : 'doc', label: fs[i].name });
        try { e.target.value = ''; } catch (err) {}
        if (add.length) self.setState({ tray: self.state.tray.concat(add).slice(-3) });
      },
      ansBorder: wrong ? '#C2410C' : 'var(--h17191D, #17191D)',
      waitInline: show(!right, 'inline-block'), waitFlex: show(!right, 'flex'),
      rightInline: show(right, 'inline'), rightFlex: show(right, 'flex'), rightBlock: show(right, 'flex'),
      wrongFlex: show(wrong, 'flex'), wrongDisplay: show(wrong, 'block'),
      hintDisplay: show(s.status === 'wait', 'block'),
      chipsDisplay: show(right || s.tries > 0, 'flex'),
      altDisplay: show(s.alt, 'block'),
      savedInline: show(s.saved, 'inline'), unsavedInline: show(!s.saved, 'inline'),
      replayDisplay: show(!s.playing, 'flex'), playingDisplay: show(s.playing, 'flex'),
      pauseIconDisplay: show(!s.paused, 'inline'), resumeIconDisplay: show(s.paused, 'inline'),
      pendingDisplay: show(s.pending, 'flex'), unsureDisplay: show(s.unsure, 'flex'),
      panelDisplay: show(s.panelOpen, 'flex'), reopenDisplay: show(!s.panelOpen, 'flex'),
      onAns: function (e) { self.setState({ ans: e.target.value, status: self.state.status === 'wrong' ? 'wait' : self.state.status }); },
      onAnsKey: function (e) { if (e.key === 'Enter') { e.preventDefault(); self.grade(self.state.ans); } },
      check: function () { self.grade(self.state.ans); },
      toggleAlt: function () { self.setState({ alt: !self.state.alt }); },
      toggleSave: function () { self.setState({ saved: !self.state.saved }); },
      replay: function () {
        var still = false;
        try { still = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
        clearTimeout(self.t1); clearTimeout(self.t2);
        self.setState({ status: 'wait', ans: '', playing: false, paused: false });
        if (still) return;
        self.t1 = setTimeout(function () { self.setState({ playing: true }); }, 40);
        self.t2 = setTimeout(function () { if (!self.state.paused) self.setState({ playing: false }); }, 6400);
      },
      togglePause: function () {
        var p = !self.state.paused;
        clearTimeout(self.t2);
        self.setState({ paused: p });
        if (!p) self.t2 = setTimeout(function () { self.setState({ playing: false, paused: false }); }, 6400);
      },
      skip: function () { clearTimeout(self.t2); self.setState({ playing: false, paused: false }); },
      onDraft: function (e) { self.setState({ draft: e.target.value }); },
      onDraftKey: function (e) { if (e.key === 'Enter') { e.preventDefault(); self.sendDraft(); } },
      send: function () { self.sendDraft(); },
      stop: function () { self.cancelReply(); },
      closePanel: function () { self.setState({ panelOpen: false }); },
      openPanel: function () { self.setState({ panelOpen: true }); }
    };
  }
  sendDraft() {
    var self = this, text = String(this.state.draft).trim(), tray = this.state.tray;
    if (this.state.rec) return;
    if (!text && !tray.length) return;
    var msgs = this.state.msgs.concat([{ text: text, chips: tray }]);
    var v = tray.length ? null : this.value(text);
    clearTimeout(this.t3);
    if (this.course.id==='1.1' && this.slide===16 && this.state.status !== 'right' && v !== null && !isNaN(v)) {
      this.setState({ msgs: msgs, draft: '', tray: [], pending: false, unsure: false });
      this.grade(text);
      return;
    }
    this.requestReply(text);
  }
  appTheme() { try { return localStorage.getItem('app-theme') === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  renderVals() { var v = this.renderVals0(); v.appCls = this.appTheme() === 'dark' ? 'app dark' : 'app'; return v; }
}

await mount(Component, {"chat":{"editor":"color","default":"#0B66E4","options":["#0B66E4","#7C4DFF","#0B7A5E","#C73A62"]},"$preview":{"width":1440,"height":960}});
