const examples={"1.1": [["2η γραμμή    [ 0   3   −9  |  9 ]", "3x₂ − 9x₃ = 9", "Διαίρεσε όλη τη γραμμή με το 3.", "x₂ − 3x₃ = 3", "Έλεγξε το δεξί μέλος.  9 ÷ 3 = 3."], ["2η γραμμή    [ 0   4   −16  |  16 ]", "4x₂ − 16x₃ = 16", "Διαίρεσε όλη τη γραμμή με το 4.", "x₂ − 4x₃ = 4", "Έλεγξε το δεξί μέλος.  16 ÷ 4 = 4."], ["2η γραμμή    [ 0   5   −25  |  25 ]", "5x₂ − 25x₃ = 25", "Διαίρεσε όλη τη γραμμή με το 5.", "x₂ − 5x₃ = 5", "Έλεγξε το δεξί μέλος.  25 ÷ 5 = 5."], ["2η γραμμή    [ 0   2   −12  |  12 ]", "2x₂ − 12x₃ = 12", "Διαίρεσε όλη τη γραμμή με το 2.", "x₂ − 6x₃ = 6", "Έλεγξε το δεξί μέλος.  12 ÷ 2 = 6."], ["2η γραμμή    [ 0   3   −6  |  21 ]", "3x₂ − 6x₃ = 21", "Διαίρεσε όλη τη γραμμή με το 3.", "x₂ − 2x₃ = 7", "Έλεγξε το δεξί μέλος.  21 ÷ 3 = 7."], ["2η γραμμή    [ 0   4   −12  |  32 ]", "4x₂ − 12x₃ = 32", "Διαίρεσε όλη τη γραμμή με το 4.", "x₂ − 3x₃ = 8", "Έλεγξε το δεξί μέλος.  32 ÷ 4 = 8."], ["2η γραμμή    [ 0   5   −20  |  10 ]", "5x₂ − 20x₃ = 10", "Διαίρεσε όλη τη γραμμή με το 5.", "x₂ − 4x₃ = 2", "Έλεγξε το δεξί μέλος.  10 ÷ 5 = 2."], ["2η γραμμή    [ 0   2   −10  |  6 ]", "2x₂ − 10x₃ = 6", "Διαίρεσε όλη τη γραμμή με το 2.", "x₂ − 5x₃ = 3", "Έλεγξε το δεξί μέλος.  6 ÷ 2 = 3."], ["2η γραμμή    [ 0   3   −18  |  12 ]", "3x₂ − 18x₃ = 12", "Διαίρεσε όλη τη γραμμή με το 3.", "x₂ − 6x₃ = 4", "Έλεγξε το δεξί μέλος.  12 ÷ 3 = 4."], ["2η γραμμή    [ 0   4   −8  |  20 ]", "4x₂ − 8x₃ = 20", "Διαίρεσε όλη τη γραμμή με το 4.", "x₂ − 2x₃ = 5", "Έλεγξε το δεξί μέλος.  20 ÷ 4 = 5."], ["2η γραμμή    [ 0   5   −15  |  30 ]", "5x₂ − 15x₃ = 30", "Διαίρεσε όλη τη γραμμή με το 5.", "x₂ − 3x₃ = 6", "Έλεγξε το δεξί μέλος.  30 ÷ 5 = 6."], ["2η γραμμή    [ 0   2   −8  |  14 ]", "2x₂ − 8x₃ = 14", "Διαίρεσε όλη τη γραμμή με το 2.", "x₂ − 4x₃ = 7", "Έλεγξε το δεξί μέλος.  14 ÷ 2 = 7."], ["Απαλοιφή ενός αγνώστου", "R₁ = [ 1   2   −1  |  4 ]", "R₂ = [ 2   5   1  |  13 ]", "R₂ − 2R₁ = [ 0   1   3  |  5 ]", "Το πρώτο στοιχείο της νέας γραμμής είναι μηδέν."], ["2η γραμμή    [ 0   4   −24  |  8 ]", "4x₂ − 24x₃ = 8", "Διαίρεσε όλη τη γραμμή με το 4.", "x₂ − 6x₃ = 2", "Έλεγξε το δεξί μέλος.  8 ÷ 4 = 2."], ["2η γραμμή    [ 0   5   −10  |  15 ]", "5x₂ − 10x₃ = 15", "Διαίρεσε όλη τη γραμμή με το 5.", "x₂ − 2x₃ = 3", "Έλεγξε το δεξί μέλος.  15 ÷ 5 = 3."], ["2η γραμμή    [ 0   2   −6  |  8 ]", "2x₂ − 6x₃ = 8", "Διαίρεσε όλη τη γραμμή με το 2.", "x₂ − 3x₃ = 4", "Έλεγξε το δεξί μέλος.  8 ÷ 2 = 4."], ["2η γραμμή    [ 0   3   −12  |  15 ]", "3x₂ − 12x₃ = 15", "Διαίρεσε όλη τη γραμμή με το 3.", "x₂ − 4x₃ = 5", "Έλεγξε το δεξί μέλος.  15 ÷ 3 = 5."], ["2η γραμμή    [ 0   4   −20  |  24 ]", "4x₂ − 20x₃ = 24", "Διαίρεσε όλη τη γραμμή με το 4.", "x₂ − 5x₃ = 6", "Έλεγξε το δεξί μέλος.  24 ÷ 4 = 6."], ["2η γραμμή    [ 0   5   −30  |  35 ]", "5x₂ − 30x₃ = 35", "Διαίρεσε όλη τη γραμμή με το 5.", "x₂ − 6x₃ = 7", "Έλεγξε το δεξί μέλος.  35 ÷ 5 = 7."], ["2η γραμμή    [ 0   2   −4  |  16 ]", "2x₂ − 4x₃ = 16", "Διαίρεσε όλη τη γραμμή με το 2.", "x₂ − 2x₃ = 8", "Έλεγξε το δεξί μέλος.  16 ÷ 2 = 8."], ["2η γραμμή    [ 0   3   −9  |  6 ]", "3x₂ − 9x₃ = 6", "Διαίρεσε όλη τη γραμμή με το 3.", "x₂ − 3x₃ = 2", "Έλεγξε το δεξί μέλος.  6 ÷ 3 = 2."], ["2η γραμμή    [ 0   4   −16  |  12 ]", "4x₂ − 16x₃ = 12", "Διαίρεσε όλη τη γραμμή με το 4.", "x₂ − 4x₃ = 3", "Έλεγξε το δεξί μέλος.  12 ÷ 4 = 3."], ["2η γραμμή    [ 0   5   −25  |  20 ]", "5x₂ − 25x₃ = 20", "Διαίρεσε όλη τη γραμμή με το 5.", "x₂ − 5x₃ = 4", "Έλεγξε το δεξί μέλος.  20 ÷ 5 = 4."], ["2η γραμμή    [ 0   2   −12  |  10 ]", "2x₂ − 12x₃ = 10", "Διαίρεσε όλη τη γραμμή με το 2.", "x₂ − 6x₃ = 5", "Έλεγξε το δεξί μέλος.  10 ÷ 2 = 5."], ["2η γραμμή    [ 0   3   −6  |  18 ]", "3x₂ − 6x₃ = 18", "Διαίρεσε όλη τη γραμμή με το 3.", "x₂ − 2x₃ = 6", "Έλεγξε το δεξί μέλος.  18 ÷ 3 = 6."], ["2η γραμμή    [ 0   4   −12  |  28 ]", "4x₂ − 12x₃ = 28", "Διαίρεσε όλη τη γραμμή με το 4.", "x₂ − 3x₃ = 7", "Έλεγξε το δεξί μέλος.  28 ÷ 4 = 7."], ["2η γραμμή    [ 0   5   −20  |  40 ]", "5x₂ − 20x₃ = 40", "Διαίρεσε όλη τη γραμμή με το 5.", "x₂ − 4x₃ = 8", "Έλεγξε το δεξί μέλος.  40 ÷ 5 = 8."], ["2η γραμμή    [ 0   2   −10  |  4 ]", "2x₂ − 10x₃ = 4", "Διαίρεσε όλη τη γραμμή με το 2.", "x₂ − 5x₃ = 2", "Έλεγξε το δεξί μέλος.  4 ÷ 2 = 2."], ["2η γραμμή    [ 0   3   −18  |  9 ]", "3x₂ − 18x₃ = 9", "Διαίρεσε όλη τη γραμμή με το 3.", "x₂ − 6x₃ = 3", "Έλεγξε το δεξί μέλος.  9 ÷ 3 = 3."], ["2η γραμμή    [ 0   4   −8  |  16 ]", "4x₂ − 8x₃ = 16", "Διαίρεσε όλη τη γραμμή με το 4.", "x₂ − 2x₃ = 4", "Έλεγξε το δεξί μέλος.  16 ÷ 4 = 4."]], "1.2": [["Το πρώτο βήμα", "[ 2   7 ]", "Ποιο στοιχείο προηγείται;", "2", "Ονομάζουμε το 2 ηγετικό στοιχείο της γραμμής."], ["Η μηδενική γραμμή", "[ 3   1 ]    [ 0   0 ]", "Σε ποια θέση θα βάλεις τη μηδενική γραμμή;", "Στο τέλος", "Οι μη μηδενικές γραμμές μπαίνουν πρώτες."], ["Σειρά των οδηγών", "[ 2   3 ]    [ 0   7 ]", "Στη δεύτερη γραμμή ο οδηγός βρίσκεται πιο δεξιά.", "7", "Κάτω από το 2 βρίσκεται μηδέν."], ["Κλιμάκωση", "[ 0   3  |  12 ]", "Κάνε τον οδηγό ίσο με 1.", "[ 0   1  |  4 ]", "Διαιρούμε όλα τα στοιχεία με το 3."], ["Ανηγμένη μορφή", "[ 1   0 ]    [ 0   1 ]", "Κοίταξε τις στήλες των οδηγών.", "1", "Ο οδηγός είναι το μόνο μη μηδενικό στοιχείο της στήλης."]], "1.3": [["Πρόσθεση", "(1, 1) + (2, 1)", "Πρόσθεσε τις αντίστοιχες συντεταγμένες.", "(3, 2)", "Η πρώτη συντεταγμένη είναι το άθροισμα των πρώτων."], ["Πρόσθεση", "(2, 1) + (2, 2)", "Πρόσθεσε τις αντίστοιχες συντεταγμένες.", "(4, 3)", "Η πρώτη συντεταγμένη είναι το άθροισμα των πρώτων."], ["Πρόσθεση", "(3, 1) + (2, 3)", "Πρόσθεσε τις αντίστοιχες συντεταγμένες.", "(5, 4)", "Η πρώτη συντεταγμένη είναι το άθροισμα των πρώτων."], ["Πρόσθεση", "(4, 1) + (2, 4)", "Πρόσθεσε τις αντίστοιχες συντεταγμένες.", "(6, 5)", "Η πρώτη συντεταγμένη είναι το άθροισμα των πρώτων."], ["Πρόσθεση", "(5, 1) + (2, 5)", "Πρόσθεσε τις αντίστοιχες συντεταγμένες.", "(7, 6)", "Η πρώτη συντεταγμένη είναι το άθροισμα των πρώτων."]], "1.4": [["Συνδυασμός στηλών", "1 · (1, 2) + 2 · (3, 1)", "Ποιο διάνυσμα προκύπτει από τον συνδυασμό;", "(7, 4)", "Οι δύο συντελεστές πολλαπλασιάζουν ολόκληρες στήλες."], ["Συνδυασμός στηλών", "2 · (1, 2) + 2 · (3, 1)", "Ποιο διάνυσμα προκύπτει από τον συνδυασμό;", "(8, 6)", "Οι δύο συντελεστές πολλαπλασιάζουν ολόκληρες στήλες."], ["Συνδυασμός στηλών", "3 · (1, 2) + 2 · (3, 1)", "Ποιο διάνυσμα προκύπτει από τον συνδυασμό;", "(9, 8)", "Οι δύο συντελεστές πολλαπλασιάζουν ολόκληρες στήλες."], ["Συνδυασμός στηλών", "4 · (1, 2) + 2 · (3, 1)", "Ποιο διάνυσμα προκύπτει από τον συνδυασμό;", "(10, 10)", "Οι δύο συντελεστές πολλαπλασιάζουν ολόκληρες στήλες."], ["Συνδυασμός στηλών", "5 · (1, 2) + 2 · (3, 1)", "Ποιο διάνυσμα προκύπτει από τον συνδυασμό;", "(11, 12)", "Οι δύο συντελεστές πολλαπλασιάζουν ολόκληρες στήλες."]]};
import {page,params,read,write,toast,dialog,link,button,el} from './ui.js';

const reader=(id,p)=>'05-reader.dc.html?lec='+id+'&p='+p;
const folder=id=>'l'+id.replace('.','');
const storedPages=()=>read('pages',{'1.1':16});
const display=ok=>ok?'flex':'none';

export function schedule(){
  const cfg=JSON.parse(localStorage.getItem('prof-answer')||'null')||{days:['mon','wed']};
  const days={mon:'Δευτέρα',tue:'Τρίτη',wed:'Τετάρτη',thu:'Πέμπτη',fri:'Παρασκευή'};
  return Object.keys(days).filter(k=>cfg.days.includes(k)).map(k=>days[k]).join(', ')+
    (cfg.days.length?' · '+(cfg.hours?.trim()||'ώρες προς επιβεβαίωση'):'Χωρίς δηλωμένο ωράριο');
}

function askTeacher(app, text=''){
  const input=el('textarea');
  input.value=text;
  input.placeholder='Γράψε την απορία σου…';
  input.maxLength=800;
  input.rows=4;
  const d=dialog('Απορία προς τον διδάσκοντα',
    el('p',app.course.id+' · Διαφάνεια '+app.slide+' · '+schedule()),
    el('p','Στην τοπική δοκιμή θα εμφανιστούν στον ρόλο καθηγητή μόνο αυτό το κείμενο και η αναφορά στη διαφάνεια.'),input,
    button('Αποστολή',()=>{
      if(!input.value.trim()) return input.focus();
      const items=read('questions',[]);
      items.push({id:Date.now(),lecture:app.course.id,page:app.slide,text:input.value.trim()});
      write('questions',items);
      d.close();
      toast('Η απορία προστέθηκε στις Απορίες του καθηγητή.');
    }));
  input.focus();
}

function saveNote(id,ref,text,kind,href,save=true){
  const notes=read('14',{seq:0,gone:{practice:true,tutor:true},own:[]});
  notes.sel=folder(id);
  notes.own=notes.own.filter(n=>n.ref!==ref);
  if(save) notes.own.unshift({id:++notes.seq,folder:notes.sel,ref,text,kind,href});
  write('14',notes);
  toast(save?'Αποθηκεύτηκε στις Σημειώσεις · '+id:'Αφαιρέθηκε από τις Σημειώσεις');
}
const saved=ref=>read('14',{}).own?.some(n=>n.ref===ref) || false;

function reading(app){
  const {id}=app.course;
  const s=app.state;
  const mark=()=>{
    app.slide=safePage();
    write('current',id);
    write('pages',{...storedPages(),[id]:app.slide});
    app.state.saved=saved('p:'+id+':'+app.slide);
    const url=new URL(location.href);
    url.searchParams.set('lec',id);
    url.searchParams.set('p',app.slide);
    window.history.replaceState(null,'',url);
  };
  const safePage=()=>Math.min(app.course.pages,Math.max(1,app.state.page));
  s.page=app.slide;
  s.sel=true;
  app.decorate=v=>{
    v.savedPage=app.state.saved?'Στις Σημειώσεις':'Αποθήκευση διαφάνειας';
  };
  mark();
  app.sync=patch=>{
    if('page' in patch) mark();
    if('saved' in patch) saveNote(id,'p:'+id+':'+app.slide,id==='1.1'&&app.slide===16?'2x₂ − 6x₃ = 8':app.course.title+' · Διαφάνεια '+app.slide,'Διαφάνεια '+app.slide,reader(id,app.slide),patch.saved);
  };
  app.mounted=()=>{
    document.title=app.course.title+' · Ανάγνωση';
    addEventListener('keydown',e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input, textarea, select, dialog *')) return;
      if(['ArrowRight','ArrowLeft'].includes(e.key)) app.go(app.state.page+(e.key==='ArrowRight'?1:-1));
    });
  };
}

function tutor(app) {

  const {id,title,pages}=app.course, p=app.slide;
  const demo=id==='1.1' && p===16;
  const source=reader(id,p);
  const lectureTitle=id+' '+title;
  app.state.saved=saved('tutor:16');
  const toBottom=()=>requestAnimationFrame(()=>{
    // The composer is sticky. Scroll the new content clear of it, not the input itself.
    const composer=document.querySelector('.tutor-composer');
    const latest=[...document.querySelectorAll('main .question,main .reply,main .reply-status')].findLast(n=>n.offsetHeight);
    if(!composer||!latest)return;
    const bottom=composer.offsetHeight+12;
    const top=(composer.parentElement.firstElementChild?.offsetHeight||0)+24;
    latest.style.scrollMarginBlock=top+'px '+bottom+'px';
    const height=window.visualViewport?.height||window.innerHeight;
    latest.scrollIntoView({block:latest.offsetHeight>height-top-bottom?'start':'end'});
  });

  app.cancelReply=()=>{};
  app.requestReply=text=>{
    if(!text.trim())return;
    const topic=text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    const card=examples[id][p-1];
    let answer=card[2]+' '+card[3]+' · '+card[4];
    if(id==='1.1' && p===16 && /διαιρ|γιατι|μελοσ|μελος/.test(topic))
      answer='Για να κρατήσουμε την ισότητα, διαιρούμε και τις δύο πλευρές με το 2. Έτσι το 8 γίνεται 4.';
    else if(!/εξηγ|διαφαν|πραξ|παραδειγ|βημα|λυση|διαιρε|απαλοιφ/.test(topic))
      answer='Στο demo μπορείς να δοκιμάσεις την ερώτηση «Εξήγησέ μου το παράδειγμα».';
    app.setState({draft:'',msgs:[...app.state.msgs,{text,page:p},
      {text:'Ενδεικτική απάντηση · '+answer,ai:true,page:p,stamp:Date.now()}]});
    toBottom();
  };
  app.sync=patch=>{
    if('saved' in patch)saveNote('1.1','tutor:16','Διαιρούμε και τα δύο μέλη με το 2.\n2x₂ − 6x₃ = 8\nx₂ − 3x₃ = 4','Από τον βοηθό · 16','02-ai-tutor.dc.html?lec=1.1&p=16',patch.saved);
  };
  app.decorate=v=>{
    const s=app.state;
    Object.assign(v,{lectureTitle,lectureId:id,reader:source,sourceTitle:'Διαφάνεια '+p+(demo?' · Γραμμή 2 του πίνακα':''),
      demoFlex:display(demo),introFlex:display(!demo),photo:'./examples/'+id+'/'+p+'.svg',pdf:'./examples/'+id+'/'+p+'.svg',
      planFlex:display(id==='1.1'),pageTitle:'Διαφάνεια '+p+' / '+pages,
      startLabel:id==='1.1'?'Διδασκαλία από την αρχή':'Πρώτη διαφάνεια',
      explain:()=>app.requestReply('Εξήγησέ μου απλά την κεντρική ιδέα της διαφάνειας.'),
      errorMessage:s.error||'Δεν έχω αρκετό υλικό γι’ αυτή την ερώτηση.'});
    v.msgs.forEach((m,i)=>{
      const row=s.msgs[i];
      const section=row.section||id;
      const refs=row.ai ? (row.pages||[row.page]).map((n,j)=>{
        const label='Πηγή · '+section+' · Διαφάνεια '+n;
        return {url:reader(section,n),label,caption:j?'Διαφάνεια '+n:label};
      }) : [];
      Object.assign(m,{cls:row.ai?'reply':'question',refs,sourceDisplay:display(row.ai),saveDisplay:display(row.ai),
        save:()=>saveNote(section,'msg:'+row.stamp,row.text,'Βοηθός · Διαφάνεια '+row.page,reader(section,row.page))});
    });
  };
  app.mounted=()=>{
    document.title='AI Βοηθός · '+lectureTitle;
    const input=document.querySelector('[aria-label="Ρώτησε για αυτό το βήμα"]');
    input.maxLength=400;
    input?.closest('main')?.append(button('Απορία προς τον διδάσκοντα',()=>askTeacher(app,app.state.draft),'quiet'));
    for (const a of document.querySelectorAll('a[href="#"]')) {
      if(a.closest('aside')){
        const key={'1':'diaisthisi','2':'morfi','3':'lymeno'}[a.textContent.trim()[0]];
        a.href=reader(id,1);
        if(id==='1.1')a.onclick=e=>{
          e.preventDefault();
          app.requestReply(key?'Εξήγησέ μου το θέμα «'+a.textContent.replace(/^\d|Εδώ είσαι/g,'')+'».':'Διδασκαλία από την αρχή',key||'diaisthisi');
        };
      } else {
        a.href='04-community.dc.html';
        a.onclick=e=>{e.preventDefault();askTeacher(app,app.state.msgs.findLast(m=>!m.ai)?.text)};
      }
    }
    if(app.state.msgs.length && !params.has('step'))toBottom();
  };
}

function practice(app){
  const prefs=read('09',{});
  const s=app.state;
  const orig=app.profList.bind(app);
  const isPreview=params.has('preview')||page==='03b';
  const taught=prefs.taught!==false||isPreview;
  const retry=(params.get('preview')==='1' || !!prefs.approved) && page==='03' && taught;
  const baseCount=3;
  app.profList=()=>{
    const list=orig();
    if(retry) list.push({...app.divEx(3,-2,5),title:'Επανέλεγχος 1.1',statement:read('07',{}).text||'Διαίρεσε όλη τη γραμμή με το 3.'});
    return list;
  };
  s.prof=s.prof.slice(0,baseCount);
  if(retry)s.prof.push(read('recheck',null));
  s.solo=read('solo',s.solo);
  if(!taught || s.cur?.src==='prof' && !app.profList()[s.cur.i])Object.assign(s,{view:'list',cur:null,status:'wait'});
  if(isPreview||params.has('list'))Object.assign(s,{view:'list',cur:null,status:'wait'});
  if(retry && (params.has('retry')||params.get('preview')==='1'))app.open('prof',3);
  if(isPreview)app.mounted=()=>{
    const banner=el('div',null,'row');
    banner.append(el('strong','Προεπισκόπηση · Οι απαντήσεις δεν αποθηκεύονται'),link('Επιστροφή',page==='03b'?'03-practice.dc.html':'09-instr-assignments.dc.html'));
    document.querySelector('main').prepend(banner);
  };
  const reference=()=> 'practice:'+app.state.cur?.src+':'+app.state.cur?.i;
  const canHint=()=>prefs.rules?.[app.state.cur?.i===3 && app.state.cur?.src==='prof'?'recheck':'practice']?.hints!=='no';
  app.sync=patch=>{
    if(isPreview)return;
    if('prof' in patch && app.state.cur?.i===3 && !isPreview)write('recheck',app.state.prof[3]);
    if('solo' in patch)write('solo',patch.solo);
    if('saved' in patch && !patch.cur && app.state.cur){
      const {src,i}=app.state.cur;
      const ex=app.item(src,i).ex;
      const ref=reference();
      saveNote('1.1',ref,ex.title+'\n'+ex.rows.map(r=>'[ '+r.slice(0,3).join(' ')+' | '+r[3]+' ]').join('\n')+
        '\n'+ex.op+' → '+app.state.vals.join(' '),'Εξάσκηση · 1.1','03-practice.dc.html?exercise='+src+'-'+i,patch.saved);
    }
    if(patch.cur)app.state.saved=saved(reference());
  };
  if(app.state.cur)app.state.saved=saved(reference());
  const selected=/^(prof|ai)-(\d+)$/.exec(params.get('exercise'));
  if(selected && taught && app.item(selected[1],Number(selected[2]))?.ex)app.open(selected[1],Number(selected[2]));
  app.decorate=v=>{
    const allow=taught && (!prefs.after || prefs.after==='now');
    v.nextText=allow?'Ολοκλήρωσες τις ασκήσεις. Δοκίμασε νέες παραλλαγές.':
      prefs.after==='approved'?'Αναμένονται νέες ασκήσεις με έγκριση του διδάσκοντα.':'Ολοκλήρωσες την εξάσκηση.';
    if(!allow)v.genIdle='none';
    v.helpUrl='02-ai-tutor.dc.html'+v.sourceUrl.slice(v.sourceUrl.indexOf('?'));
    const rule=prefs.rules?.[app.state.cur?.src==='prof' && app.state.cur?.i===3?'recheck':'practice'];
    v.shareFlex=display(rule?.share!=='no' && !isPreview && app.state.status==='right');
    v.shareStep=()=>{
      if(rule?.share==='no'||isPreview||app.state.status!=='right')return;
      const text='1.1 · '+v.op+' → [ '+app.state.vals.slice(0,3).join('  ')+' | '+app.state.vals[3]+' ]';
      const d=dialog('Κοινοποίηση στην ομάδα 1.1',el('p',text),button('Κοινοποίηση',()=>{
        const community=read('04',{});
        const sent=community.sent||{};
        const message={text,time:new Date().toLocaleTimeString('el-GR',{hour:'2-digit',minute:'2-digit'}),card:false};
        write('04',{...community,sent:{...sent,g11:[...(sent.g11||[]),message]}});
        d.close();
        toast('Το βήμα προστέθηκε στη συζήτηση της 1.1.');
      }));
    };
    if(app.state.cur?.src==='prof'){
      const cur=app.state.cur.i===3?'recheck':'practice';
      const label=prefs.rules?.[cur]?.grade==='yes'?' · Με βαθμό (δοκιμή)':'';
      v.title+=label;
    }
    if(isPreview)v.toggleSave=()=>toast('Η αποθήκευση είναι ανενεργή στην προεπισκόπηση.');
    if(!canHint()||app.state.solo){
      v.hintBtn=v.hintDisplay=v.helpFlex='none';
      if(app.state.status==='wrong')v.fbText='Κάποιο κελί δεν ταιριάζει στην πράξη. Δοκίμασε ξανά.';
    }
    for (const [i,row] of v.profItems.entries()){
      const policy=prefs.rules?.[i===3?'recheck':'practice'];
      if(policy?.grade==='yes')row.sub+=' · Με βαθμό · '+(policy.hints==='yes'?'με υποδείξεις':'χωρίς υποδείξεις')+' · '+(policy.share==='yes'?'με κοινοποίηση':'χωρίς κοινοποίηση');
    }
    if(!taught && !isPreview){
      v.newText='Η εξάσκηση 1.1 δεν έχει ανοίξει ακόμη.';
      v.newBanner='flex';v.doneBanner=v.aiSection='none';v.profItems=[];v.taughtSub='Δεν είναι διαθέσιμη';
    }
  };
}
export function study(app){
  if(page==='Main'){
    app.pages=storedPages();
    app.state.q='';
    if(!app.LEC.some(x=>x.num===app.course.id)) app.state.showAll=true;
    app.mounted=()=>{
      for (const card of document.querySelectorAll('article'))card.addEventListener('click',e=>{
        if (!e.target.closest('a,button')&&!window.getSelection().toString())card.querySelector('a')?.click();
      });
    };
  }
  if(page==='05')reading(app);
  if(page==='02')tutor(app);
  if(page==='03'||page==='03b')practice(app);
  if(page==='14') {
    app.mounted=()=>{
      const add=[...document.querySelectorAll('button')].find(n=>n.textContent.includes('Νέα σημείωση'));
      add?.addEventListener('click',()=>[...document.querySelectorAll('textarea')].at(-1)?.focus());
    };
  }
  if(page==='04'){
    if(params.has('ask')){
      app.selectConversation('groups','g11');
      if(!app.state.draft)app.state.draft='Διαφάνεια 16 · Γιατί διαιρούμε και το 8 με το 2;';
    }
    app.decorate=v=>{
      v.availability=schedule();
      v.chat=app.props.chat;
      const shared=read('10',{}).sent;
      if(shared?.aud==='all' && app.state.sel==='g11'){
        v.postFlex='flex';
        v.postText=shared.text;
      } else {v.postFlex='none';v.postText=''}
    };
    app.mounted=()=>{
      const title=[...document.querySelectorAll('span')].find(n=>n.textContent==='Απορία προς τον διδάσκοντα');
      title?.parentNode.append(button('Γράψε απορία',()=>askTeacher(app)));
      const card=[...document.querySelectorAll('span')].find(n=>n.textContent==='Υλικό επίδειξης');
      if(card)card.parentNode.append(link('Άνοιγμα',reader('1.1',16)));
    };
  }
  if(page==='15'||page==='16'){
    app.state.solo=read('solo',false);
    app.sync=patch=>{if('solo' in patch)write('solo',patch.solo)};
    app.decorate=v=>{
      const data=read('03',{}),states=[...(data.prof||[null,null,null]).slice(0,3),...(data.ai||[]).map(x=>x.done)];
      if(read('09',{}).approved)states.push(read('recheck',null));
      const left=states.filter(x=>!x).length,pg=page==='16'?(storedPages()['1.1']||1):app.slide,maxPg=page==='16'?30:app.course.pages;
      const additional=read('homework',[]).filter(t=>t.active && !t.submitted && (t.lecture!=='1.2'||read('13',{}).taught));
      v.gradeLabel=read('09',{}).rules?.practice?.grade==='yes'?'Από τον διδάσκοντα · με βαθμό':'Από τον διδάσκοντα · χωρίς βαθμό';
      Object.assign(v,{alone:states.filter(x=>x==='alone').length,hinted:states.filter(x=>x==='hint').length,left:left+additional.length,
        exercises:additional.length?("Νέες αναθέσεις · "+additional.length):read('09',{}).taught===false?'Η εξάσκηση δεν έχει ανοίξει':left===0?'Η εξάσκηση ολοκληρώθηκε':left===1?'1 άσκηση σε εκκρεμότητα':left+' ασκήσεις σε εκκρεμότητα',
        resume:app.course.id+' · Διαφάνεια '+pg+' / '+maxPg,pg,maxPg,pct:100*pg/maxPg+'%',p11:pg});
    };
  }
}
