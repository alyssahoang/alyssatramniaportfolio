// Shared by the practice test pages. Each page defines TEST, M, P, S, Q, CASE_TITLE and CASE first.
const DOCS="https://learn.microsoft.com/en-us/";
const caseHtml=()=>'<div class="card"><h3>Case study: '+CASE_TITLE+"</h3>"+CASE.map(([t,b])=>"<details open><summary><b>"+t+"</b></summary><p>"+b+"</p></details>").join("")+"</div>";

const LIMIT=100*60, L="ABCD";
let i=0, ans, flags, left, tick, done;
const $=id=>document.getElementById(id);
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
const fmt=s=>esc(s).replace(/```([\s\S]*?)```/g,"<pre>$1</pre>");
const isRight=n=>ans[n].length===Q[n][3].length && Q[n][3].every(x=>ans[n].includes(x));
const btn=(text,fn,cls="",off=false)=>{const b=document.createElement("button");b.textContent=text;b.onclick=fn;b.className=cls;b.disabled=off;return b};
const foot=(...els)=>$("footer").replaceChildren(...els);
const gap=()=>Object.assign(document.createElement("span"),{className:"spacer"});

function clock(){$("timer").textContent="Time remaining "+String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0")}

function intro(){
  clearInterval(tick);$("timer").textContent="";$("progress").textContent="";
  $("main").innerHTML=`<div class="card"><h1>DP-600 practice test ${TEST}</h1><p>${Q.length} original practice questions, the last ${Q.filter(q=>q[6]).length} on a case study, ${LIMIT/60} minutes. You can flag questions, move back and forth and review before submitting. Answers and explanations appear only after you submit. The test submits itself when time runs out. Closing or reloading the page clears your answers.</p><p class="note">These are original practice questions, not real exam questions. This site is not affiliated with or endorsed by Microsoft. A score here does not predict an exam result.</p></div>`;
  foot(gap(),btn("Start test",start,"primary"));
}
function start(){
  ans=Q.map(()=>[]);flags=new Set();left=LIMIT;done=false;i=0;
  const end=Date.now()+LIMIT*1000;
  tick=setInterval(()=>{left=Math.max(0,Math.round((end-Date.now())/1000));clock();if(!left)submit()},500);
  clock();show(0);
}
function options(n,review){
  const [,, opts, key]=Q[n], type=key.length>1?"checkbox":"radio";
  return opts.map((o,k)=>{
    const picked=ans[n].includes(k);
    let cls="", note="";
    if(review){
      if(picked&&!key.includes(k)){cls="wrong";note=" ✗ Your answer, incorrect"}
      else if(key.includes(k)){cls="right";note=picked?" ✓ Your answer, correct":" ✓ Correct answer"}
    }
    return `<label class="opt ${cls}"><input type="${type}" name="q${n}" value="${k}" ${picked?"checked":""} ${review?"disabled":""}><div><b>${L[k]}.</b> ${fmt(o)}<span class="verdict ${cls==="wrong"?"no":"ok"}">${note}</span></div></label>`;
  }).join("");
}
function show(n){
  i=n;$("progress").textContent=`Question ${n+1} of ${Q.length}`;
  $("main").innerHTML=(Q[n][6]?caseHtml():"")+`<div class="card"><div class="tag">${Q[n][0]}</div><p>${fmt(Q[n][1])}</p>${options(n,false)}</div>`;
  $("main").onchange=()=>ans[i]=[...$("main").querySelectorAll("input:checked")].map(x=>+x.value);
  const flag=btn(flags.has(n)?"Unflag":"Flag for review",()=>{flags.has(n)?flags.delete(n):flags.add(n);show(n)});
  foot(flag,gap(),btn("Previous",()=>show(n-1),"",n===0),btn("Review all",overview),
    n<Q.length-1?btn("Next",()=>show(n+1),"primary"):btn("Finish",overview,"primary"));
  scrollTo(0,0);
}
function overview(){
  $("progress").textContent="Review";
  const open=ans.filter(a=>!a.length).length;
  $("main").innerHTML=`<div class="card"><h2>Review your answers</h2><p>${open} unanswered, ${flags.size} flagged. Shaded means answered; an orange border means flagged.</p><div class="grid"></div></div>`;
  Q.forEach((_,n)=>$("main").querySelector(".grid").append(btn(n+1,()=>show(n),(ans[n].length?"done ":"")+(flags.has(n)?"flag":""))));
  foot(gap(),btn("Submit test",()=>{if(confirm(open?`${open} questions are unanswered. Submit anyway?`:"Submit your answers?"))submit()},"primary"));
}
function submit(){
  if(done)return;done=true;clearInterval(tick);
  const score=Q.filter((_,n)=>isRight(n)).length;
  $("progress").textContent="Results";$("timer").textContent="";
  const areas=[M,P,S].map(a=>{const ids=Q.map((q,n)=>n).filter(n=>Q[n][0]===a);return `<li>${a}: ${ids.filter(isRight).length}/${ids.length}</li>`}).join("");
  const render=onlyWrong=>{
    $("main").innerHTML=`<div class="card"><h2>${score} of ${Q.length} correct (${Math.round(score/Q.length*100)}%)</h2><ul>${areas}</ul></div>`+
      Q.map((q,n)=>onlyWrong&&isRight(n)?"":(n===Q.findIndex(x=>x[6])?caseHtml():"")+`<div class="card"><div class="tag">Question ${n+1} · ${q[0]}</div><p class="verdict ${isRight(n)?"ok":"no"}">${isRight(n)?"Correct":ans[n].length?"Incorrect":"Not answered"}</p><p>${fmt(q[1])}</p>${options(n,true)}<p>${esc(q[4])}</p><p class="note"><a href="${DOCS+q[5]}" target="_blank" rel="noopener">Read more on Microsoft Learn</a></p></div>`).join("");
    foot(btn(onlyWrong?"Show all":"Show missed only",()=>render(!onlyWrong)),gap(),btn("Retake",intro,"primary"));
    scrollTo(0,0);
  };
  $("main").onchange=null;render(false);
}
intro();
