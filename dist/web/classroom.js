import {page,params,read,write,toast,dialog,dropdown,link,button,el} from './ui.js';
import {schedule} from './study.js';

const quiz=()=>read('quiz12',[
  'Πού πρέπει να βρίσκονται οι μηδενικές γραμμές σε κλιμακωτή μορφή;',
  'Πώς αλλάζει η θέση του οδηγού στοιχείου από γραμμή σε γραμμή;',
  'Τι τιμές έχουν τα στοιχεία κάτω από ένα οδηγό στοιχείο;','',''
]);
const count=()=>quiz().filter(Boolean).length;
const draft='Διαίρεσε όλη τη γραμμή με το 3 και γράψε τη νέα γραμμή.';
const quizUrl='09-instr-assignments.dc.html?quiz=1';
const reader=(lecture,p)=>'05-reader.dc.html?lec='+lecture+'&p='+p;
const box=()=>document.querySelector('main > div');

function editQuiz(app){
  const fields=quiz().map((t,i)=>{
    const field=el('textarea');
    field.rows=2;
    field.maxLength=500;
    field.value=t;
    field.placeholder='Ερώτηση '+(i+1);
    field.setAttribute('aria-label',field.placeholder);
    return field;
  });
  const d=dialog('Κουίζ 1.2 · Προετοιμασία',el('p','Οι ερωτήσεις παραμένουν στο προσχέδιο του διδάσκοντα.'),
    ...fields,button('Αποθήκευση προσχεδίου',()=>{
      app.quiz=fields.map(f=>f.value.trim());
      write('quiz12',app.quiz);
      app.draw();
      d.close();
    }),button('Μετατροπή σε άσκηση 1.2',()=>{
      app.quiz=fields.map(f=>f.value.trim());
      const text=app.quiz.filter(Boolean).map((t,i)=>(i+1)+'. '+t).join('\n');
      if(!text)return fields[0].focus();
      write('quiz12',app.quiz);
      app.draw();
      d.close();
      app.newTask('1.2',text);
    }));
}
function instructor(app){
  const settings=read('09',{});
  app.state.sent=!!settings.approved;
  if(params.has('draft'))app.state.draft=true;
  const focusDraft=()=>document.querySelector('[aria-label="Προσχέδιο ερώτησης"]')?.scrollIntoView({block:'center'});
  app.sync=patch=>{
    if('sent' in patch)write('09',{...read('09',{}),approved:patch.sent,sel:'recheck',filter:'all'});
  };

  app.sendQ=()=>{
    const q=app.state.q.trim();
    if(!q)return;
    const answer='Ενδεικτική απάντηση · Στο παράδειγμα οι 8 από τις 24 απαντήσεις διατηρούν το αρχικό δεξί μέλος. Δοκίμασε νέα γραμμή με διαφορετικό διαιρέτη.';
    app.setState({q:'',extra:[...app.state.extra,{q,answer}]});
  };
  app.decorate=v=>{
    v.availability=schedule();
    v.status11=settings.taught===false?'Δεν έχει διδαχθεί':'Διδάχθηκε · 3 ασκήσεις εξάσκησης';
    v.status12=read('13',{}).taught?'Διδάχθηκε':'Σε προετοιμασία';
    v.quizCount=count();
    v.extra=app.state.extra;
    v.openDraft=()=>{app.setState({draft:true});focusDraft()};
    v.approve=()=>{
      if(!app.state.text.trim())return toast('Συμπλήρωσε τη διατύπωση.');
      if(read('09',{}).taught===false)return toast('Άνοιξε πρώτα την 1.1 από τις Αναθέσεις.');
      app.setState({sent:true});
    };
    if(app.state.sent){
      for(const option of Object.values(v.lv))option.on=()=>toast('Κάνε πρώτα αναίρεση της ανάθεσης.');
    }
  };
  app.painted=()=>{
    const field=document.querySelector('[aria-label="Προσχέδιο ερώτησης"] input');
    if(field)field.readOnly=app.state.sent;
  };
  app.mounted=()=>{
    app.painted();
    if(params.has('draft'))focusDraft();
    const progress=document.querySelector('[aria-label="Ερωτήσεις κουίζ"]');
    progress.setAttribute('aria-valuenow',count());
    progress.firstElementChild.style.width=(20*count())+'%';
    for(const [i,card] of document.querySelectorAll('[aria-label="Υλικό"] article').entries()){
      const a=link('',reader('1.'+(i+1),1));
      a.className='material';
      card.replaceWith(a);
      a.append(card);
    }
  };
}

function assignments(app){
  if(params.has('quiz')||params.has('recheck'))Object.assign(app.state,{sel:params.has('quiz')?'quiz12':'recheck',filter:'all'});
  app.quiz=quiz();
  const original=app.data.bind(app);
  app.data=()=>{
    const d=original();
    d.recheck.items=[(read('07',{}).text||draft)+'  [0, 3, −6 | 15]'];
    d.quiz12.desc='Προσχέδιο για την τάξη. Έτοιμες ερωτήσεις '+count()+' / 5.';
    if(app.state.taught===false){
      d.practice.status='Κρυφή';
      d.practice.group='draft';
      d.practice.desc='Η εξάσκηση θα εμφανιστεί μόλις ανοίξεις την 1.1.';
      if(app.state.approved)d.recheck.status='Σε αναμονή της 1.1';
    }
    return d;
  };
  app.decorate=v=>{
    v.quizCount=count();
    v.practiceLabel='3 ασκήσεις · '+(app.state.rules.practice.grade==='yes'?'με βαθμό':'χωρίς βαθμό');
    v.editQuiz=()=>editQuiz(app);
    v.trial='03-practice.dc.html?preview='+(app.state.sel==='recheck'?'1':'practice');
    v.approve=()=>{
      if(!app.state.taught)return toast('Άνοιξε πρώτα την 1.1 στην Εξάσκηση.');
      if(!read('07',{text:draft}).text.trim())return toast('Συμπλήρωσε πρώτα τη διατύπωση.');
      app.setState({approved:true,filter:'all'});
    };
    const data=app.data();
    for(const [k,item] of Object.entries(v.sg.filter)){
      item.on=()=>{
        const next=Object.keys(data).find(id=>k==='all'||data[id].group===k);
        app.setState({filter:k,sel:next||app.state.sel});
      };
    }
  };
  app.mounted=()=>{
    if(params.has('quiz'))editQuiz(app);
  };
}

function inbox(app){
  const group=el('section',null,'stack');
  group.setAttribute('aria-label','Απορίες τοπικής δοκιμής');
  const paint=()=>{
    group.replaceChildren();
    const questions=read('questions',[]);
    for(const q of questions.reverse()){
      if(q.reply && app.state.filter==='open')continue;
      const card=el('article',null,'options');
      const heading=el('div',null,'row');
      heading.append(el('strong','Φοιτητής · '+q.lecture+' · '+(q.reply?'Απαντήθηκε':'Αναπάντητη')),
        link('Διαφάνεια '+q.page,reader(q.lecture,q.page)));
      card.append(heading,el('div',q.text,'question'));
      if(q.reply)card.append(el('div',q.reply,'reply'));
      else {
        const input=el('textarea');
        input.placeholder='Απάντησε στον φοιτητή…';
        input.maxLength=1600;
        input.setAttribute('aria-label',input.placeholder);
        input.value=q.draft||'';
        input.oninput=()=>write('questions',read('questions',[]).map(x=>x.id===q.id?{...x,draft:input.value}:x));
        card.append(input,button('Απάντηση στον φοιτητή',()=>{
          if(!input.value.trim())return input.focus();
          write('questions',read('questions',[]).map(x=>x.id===q.id?{...x,reply:input.value.trim(),draft:''}:x));
          paint();
          toast('Η απάντηση εμφανίζεται στις ειδοποιήσεις του φοιτητή.');
        }));
      }
      group.append(card);
    }
    group.hidden=!group.children.length;
  };
  app.mounted=()=>{
    box().prepend(group);
    paint();
    addEventListener('storage',e=>{if(e.key==='study:v1:questions')paint()});
  };
  app.sync=patch=>{if('filter' in patch)paint()};
  app.decorate=v=>{
    v.showQuestion=()=>{
      const reply=document.querySelector('main textarea:not(.options textarea)');
      if(reply && !app.state.sent)reply.focus();
      else document.querySelector('main [aria-label^="Απορία"]')?.scrollIntoView({block:'center'});
    };
    if(read('questions',[]).some(q=>!q.reply))v.emptyDisplay='none';
  };
}

export function classroom(app){
  if(page==='07')instructor(app);
  if(page==='08')app.decorate=v=>{v.quizCount=count()};
  if(page==='09')assignments(app);
  if(page==='10')inbox(app);
  if(page==='11')app.decorate=v=>{v.draftLabel=read('09',{}).approved?'Εγκρίθηκε':'Προς έγκριση'};
  if(page==='12')teacherRound(app);
  if(page==='13')app.decorate=v=>{
    v.todos[1].sub='Έτοιμες ερωτήσεις '+count()+' / 5.';
    v.todos[1].href=quizUrl;
    v.todos[2].href='09-instr-assignments.dc.html?new=1';
    const run=JSON.parse(localStorage.getItem('prof-live')||'null');
    if(run?.paired){
      v.sourceTag='Τοπική συμμετοχή · 1 φοιτητής';
      v.delta=delta(run.r1,run.r2);
    }
  };
  if(page==='17')studentRound(app);
  if(page==='Main'||page==='07')materials(app);
  if(['03','09'].includes(page)&&!params.has('preview'))homework(app);
}

// The preview runs in two tabs on a single machine. Only the result of the check
// goes to the teacher tab. The four response cells stay in the student's tab.
function delta(a,b){
  if(a.c===b.c)return a.c?'Και οι δύο προσπάθειες ήταν σωστές.':'Και οι δύο προσπάθειες ήταν λανθασμένες.';
  return a.c?'Η δεύτερη προσπάθεια ήταν λανθασμένη.':'Η δεύτερη προσπάθεια ήταν σωστή.';
}
const ballot=(id,stage)=>'ballot:'+id+':'+stage;
function teacherRound(app){
  const paired=params.has('paired');
  const previous=read('round',null);
  const localLink='12-instr-live.dc.html?paired=1';
  app.state.show=!!read('10',{}).sent?.inClass;
  app.decorate=v=>{
    v.modeLabel=paired?'Τοπική συμμετοχή':'Προσομοίωση · υποθετικά δεδομένα';
    v.roundHelp=paired?'Άνοιξε και την καρτέλα του φοιτητή στον ίδιο browser. Μόλις ανοίξεις την ερώτηση θα μπορεί να απαντήσει.':'Δοκίμασε τους δύο γύρους με υποθετικές απαντήσεις ή επίλεξε δοκιμή σε δύο καρτέλες.';
    v.ofTotal=paired?'από 1 απάντησαν':'από 24 απάντησαν';
    if(paired&&app.state.r2)v.delta=delta(app.state.r1,app.state.r2);
  };
  app.mounted=()=>{
    const tools=el('div',null,'row');
    if(paired){
      const student=link('Άνοιγμα φοιτητή σε νέα καρτέλα','17-live-mobile.dc.html?paired=1');
      student.target='_blank';
      student.rel='noopener';
      tools.append(student,link('Προσομοίωση 24 απαντήσεων','12-instr-live.dc.html'));
    } else tools.append(link('Δοκιμή σε δύο καρτέλες',localLink));
    box().prepend(tools);
  };
  if(!paired)return;
  app.TOTAL=1;
  let id=previous?.id||Date.now();
  if(previous)Object.assign(app.state,previous.state);
  const save=()=>write('round',{id,state:app.state});
  const vote=()=>read(ballot(id,app.state.stage),null);
  app.sync=patch=>{
    if(patch.stage==='ready') {
      write(ballot(id,'a1'),null);
      write(ballot(id,'a2'),null);
      id=Date.now();
    }
    if(patch.stage==='a2')app.state.reveal=false;
    save();
  };
  app.collect=()=>{
    if(['a1','a2'].includes(app.state.stage))app.setState({n:vote()===null?0:1});
  };
  app.closeRound=()=>{
    const c=vote();
    if(c===null)return toast('Δεν έχει υποβληθεί απάντηση στην καρτέλα φοιτητή.');
    const result={n:1,c};
    if(app.state.stage==='a1')app.setState({stage:'first',r1:result});
    else {
      localStorage.setItem('prof-live',JSON.stringify({paired:true,r1:app.state.r1,r2:result}));
      app.setState({stage:'compare',r2:result});
    }
  };
  addEventListener('storage',e=>{
    if(e.key==='study:v1:'+ballot(id,app.state.stage))app.collect();
  });
  if(app.state.stage==='talk'&&app.state.left>0){
    app.t=setInterval(()=>{
      app.setState({left:Math.max(app.state.left-1,0)});
      if(!app.state.left)clearInterval(app.t);
    },1000);
  }
  app.collect();
  save();
}

function studentRound(app){
  if(!params.has('paired')){
    app.decorate=v=>{v.invitation='Ο διδάσκων άνοιξε μια ερώτηση'};
    app.mounted=()=>{
      const note=el('div','Αυτόνομη προσομοίωση','muted');
      if(read('round',null))note.append(link('Σύνδεση με την τάξη','17-live-mobile.dc.html?paired=1'));
      document.querySelector('main').prepend(note);
    };
    return;
  }
  let id;
  const banner=el('p',null,'muted');
  const current=()=>read('round',{}).state||{stage:'ready'};
  function update(){
    const round=read('round',{}), live=current();
    if(id!==round.id){
      id=round.id;
      const prev=JSON.parse(sessionStorage.getItem('my-round')||'null');
      app.state=prev?.id===id&&id?prev.state:{stage:'invite',round:1,vals:['','','',''],sent:null,need:false};
    }
    const s=app.state, open=live.stage==='a1'||live.stage==='a2';
    let stage='invite',n=1;
    banner.textContent='Τοπική συμμετοχή · Περιμένεις τον διδάσκοντα.';
    if(live.stage!=='ready'){
      n=['a2','compare'].includes(live.stage)?2:1;
      stage='wait';
      if(open && read(ballot(id,live.stage),null)===null){
        stage=n===2 || s.stage==='answer'?'answer':'invite';
        banner.textContent='Τοπική συμμετοχή · '+n+'η προσπάθεια';
      }
      if(live.stage==='talk')stage='talk';
      if(live.reveal && s.sent && ['first','compare'].includes(live.stage))stage='done';
    }
    if(live.show)banner.textContent+='  Απορία στην τάξη · Γιατί διαιρούμε και το 8 με το 2;';
    if(s.stage!==stage||s.round!==n)app.setState({stage,round:n,need:false});
    else app.draw?.();
  }
  app.sync=()=>sessionStorage.setItem('my-round',JSON.stringify({id,state:app.state}));
  app.decorate=v=>{
    const live=current();
    v.invitation=live.stage==='ready'?'Περιμένεις να ανοίξει η ερώτηση':'Ο διδάσκων άνοιξε μια ερώτηση';
    if(live.stage==='ready')v.stepTag='Αναμονή';
    if(live.stage==='compare')v.waitText='Ο διδάσκων θα δείξει το αποτέλεσμα στην τάξη.';
    v.open=()=>{if(current().stage==='a1')app.setState({stage:'answer'})};
    v.retry=()=>toast('Η δεύτερη προσπάθεια ανοίγει από τον διδάσκοντα.');
    v.reset=update;
    v.submit=()=>{
      const slot=current().stage;
      if(slot!=='a'+app.state.round||read('round',{}).id!==id)return update();
      if(read(ballot(id,slot),null)!==null)return update();
      const vals=app.state.vals, nums=vals.map(x=>app.num(x));
      if(nums.some(x=>x===null||!Number.isFinite(x)))return app.setState({need:true});
      const answer=Number(nums.every((x,i)=>x===app.ANS[i]));
      write(ballot(id,slot),answer);
      app.setState({stage:'wait',sent:vals.slice()});
    };
  };
  app.painted=()=>{
    for(const b of document.querySelectorAll('main button')){
      if(b.textContent.trim()==='Άνοιγμα ερώτησης')b.disabled=current().stage!=='a1';
      if(['Από την αρχή','Δεύτερη προσπάθεια'].includes(b.textContent.trim()))b.hidden=true;
    }
  };
  app.mounted=()=>{
    document.querySelector('main').prepend(banner);
    addEventListener('storage',e=>{if(e.key==='study:v1:round')update()});
    update();
  };
}


function materials(app){
  if(page!=='07')return;
  const mounted=app.mounted;
  app.mounted=()=>{
    mounted?.();
    const parent=document.querySelector('[aria-label="Υλικό"]');
    parent.querySelector('button').replaceWith(button('Όλες οι διαλέξεις · '+app.courses.length,
      ()=>dialog('Παραδείγματα',...app.courses.map(c=>link(c.id+' '+c.title,reader(c.id,1)))),'quiet'));
  };
}

// Open-response work is separate from auto-checked matrix exercises.
function homework(app){
  const prof=page==='09',mounted=app.mounted,decorate=app.decorate,painted=app.painted;
  const list=el('section',null,'stack');
  const tasks=()=>read('homework',[]);
  const open=t=>t.active&&(t.lecture!=='1.2'||read('13',{}).taught);
  function patch(id,values){
    write('homework',tasks().map(t=>t.id===id?{...t,...values}:t));
    paint();
  }
  let draft;
  function create(lecture=draft?.lecture||app.course.id,prompt=draft?.prompt||''){
    const trigger=document.querySelector('.new-assignment');
    const select=el('select',null,'local-input');
    select.setAttribute('aria-label','Διάλεξη της ανάθεσης');
    for(const c of app.courses){
      const o=el('option',c.id+' '+c.title);
      o.value=c.id;
      select.append(o);
    }
    select.value=lecture;
    const field=el('textarea');
    field.rows=4;
    field.maxLength=2600;
    field.value=prompt;
    field.placeholder='Γράψε την εκφώνηση…';
    field.setAttribute('aria-label','Εκφώνηση');
    const note=el('p',null,'muted');
    function remember(){draft={lecture:select.value,prompt:field.value}}
    field.oninput=remember;
    select.onchange=()=>{remember();note.textContent=select.value==='1.2'&&!read('13',{}).taught?
      'Η 1.2 θα εμφανιστεί στην Εξάσκηση μόλις τη σημειώσεις ως διδαγμένη στην Ανασκόπηση.':'Ο φοιτητής θα απαντήσει με δικό του κείμενο στην Εξάσκηση.'};
    const courseLabel=el('label','Διάλεξη'),promptLabel=el('label','Εκφώνηση');
    courseLabel.append(select);
    promptLabel.append(field);
    const d=dropdown(trigger,'assignment-card','Νέα ανάθεση',courseLabel,promptLabel,note,
      button('Έγκριση και δημοσίευση',()=>{
        if(!field.value.trim())return field.focus();
        write('homework',[{id:Date.now(),lecture:select.value,prompt:field.value.trim(),active:true},...tasks()]);
        draft=null;
        d.close(true);
        app.setState({filter:'all'});
        paint();
        list.scrollIntoView({block:'center'});
      }),
      link('Επεξεργασία επανελέγχου 1.1','07-instructor.dc.html?draft=1'));
    if(!d)return;
    select.onchange();
    field.focus({preventScroll:true});
  }
  if(prof)app.newTask=create;
  function answer(t){
    const input=el('textarea');
    input.rows=5;
    input.maxLength=2500;
    input.placeholder=prof?'Σχόλιο στον φοιτητή':'Η απάντησή σου';
    input.setAttribute('aria-label',input.placeholder);
    input.value=prof?t.comment||'':read('answer:'+t.id,'');
    if(!prof)input.oninput=()=>write('answer:'+t.id,input.value);
    const d=dialog('Ανάθεση · '+t.lecture,el('div',t.prompt,'question'),
      ...(prof?[el('strong','Απάντηση φοιτητή'),el('div',t.submitted,'question')]:[]),
      input,button(prof?'Αποστολή σχολίου':'Υποβολή απάντησης',()=>{
        if(!input.value.trim())return input.focus();
        patch(t.id,prof?{comment:input.value.trim()}:{submitted:input.value.trim()});
        d.close();
      }));
    input.focus();
  }
  function paint(){
    list.replaceChildren();
    for(const t of tasks()){
      const status=t.submitted?'done':t.active?'live':'draft';
      if(prof?(app.state.filter!=='all' && app.state.filter!==status):!open(t))continue;
      const card=el('article',null,'options');
      const head=el('div',null,'row');
      const label=t.submitted?'Απαντήθηκε':open(t)?'Ενεργή':t.active?'Σε αναμονή διδασκαλίας':'Σε παύση';
      head.append(el('strong','Ανάθεση · '+t.lecture+' · '+label),link('Διάλεξη '+t.lecture,reader(t.lecture,1)));
      card.append(head,el('div',t.prompt,'question'));
      if(t.submitted)card.append(el('div',t.submitted,'question'));
      if(t.comment)card.append(el('strong','Σχόλιο διδάσκοντα'),el('div',t.comment,'reply'));
      const actions=el('div',null,'row');
      if(prof)actions.append(button(t.active?'Παύση ανάθεσης':'Ενεργοποίηση',()=>patch(t.id,{active:!t.active}),'quiet'));
      if(prof?!!t.submitted:!t.submitted)actions.append(button(prof?'Σχόλιο':'Απάντησε',()=>answer(t)));
      card.append(actions);
      list.append(card);
    }
    list.hidden=!list.children.length||(!prof&&app.state.view!=='list');
  }
  app.decorate=v=>{
    decorate?.(v);
    if(prof)v.createTask=()=>create();
  };
  let context;
  app.painted=()=>{
    painted?.();
    const next=prof?app.state.filter:app.state.view;
    if(next!==context){context=next;paint()}
  };
  app.mounted=()=>{
    mounted?.();
    if(prof){
      box().append(list);
      if(params.has('new'))create('1.2');
    }else document.querySelector('main').prepend(list);
    addEventListener('storage',e=>{if(['study:v1:homework','study:v1:13'].includes(e.key))paint()});
    paint();
  };
}
