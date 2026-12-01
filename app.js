(() => {
const $=id=>document.getElementById(id);
function navigate(view){
 document.querySelectorAll(".view").forEach(x=>x.classList.remove("active"));
 const target=$("view-"+view);if(target)target.classList.add("active");
 document.querySelectorAll("[data-view]").forEach(a=>a.classList.toggle("active",a.dataset.view===view));
 $("mainNav").classList.remove("open");
 if(view==="progress")renderProgress();
 if(view==="cases")renderCases();
 if(view==="knowledge")renderKnowledge();
 window.scrollTo({top:0,behavior:"smooth"});
}
function renderCases(){
 const search=($("caseSearch").value||"").toLowerCase(),filter=$("caseFilter").value;
 const list=window.CLINICAL_CASES.filter(c=>(filter==="all"||c.disease===filter)&&[c.title,c.summary,c.age,c.setting].join(" ").toLowerCase().includes(search));
 $("caseGrid").innerHTML=list.map(c=>`<button class="case-card" data-case="${c.id}"><span class="tag">${c.disease==="measles"?"Корь":c.disease==="rubella"?"Краснуха":c.disease==="mumps"?"Паротит":c.disease==="pertussis"?"Коклюш":"Ветряная оспа"}</span><h3>${c.title}</h3><p>${c.age} • ${c.summary}</p><span>Открыть клинический разбор →</span></button>`).join("")||'<div class="panel">По вашему запросу ничего не найдено.</div>';
 document.querySelectorAll("[data-case]").forEach(b=>b.addEventListener("click",()=>showCase(b.dataset.case)));
}
function renderKnowledge(){
 const search=($("knowledgeSearch").value||"").toLowerCase();
 const items=window.KNOWLEDGE.filter(k=>(k.title+" "+k.subtitle+" "+k.sections.map(s=>s.join(" ")).join(" ")).toLowerCase().includes(search));
 $("knowledgeList").innerHTML=items.map((k,i)=>`<button class="knowledge-item ${i===0?"active":""}" data-knowledge="${k.id}"><b>${k.title}</b><small>${k.subtitle}</small></button>`).join("")||'<div class="panel">Темы не найдены.</div>';
 document.querySelectorAll("[data-knowledge]").forEach(b=>b.addEventListener("click",()=>openKnowledge(b.dataset.knowledge)));
 if(items.length)openKnowledge(items[0].id);
}
function openKnowledge(id){
 const k=window.KNOWLEDGE.find(x=>x.id===id);if(!k)return;
 document.querySelectorAll("[data-knowledge]").forEach(b=>b.classList.toggle("active",b.dataset.knowledge===id));
 $("knowledgeArticle").innerHTML=`<span class="eyebrow">УЧЕБНЫЙ КОНСПЕКТ</span><h2>${k.title}</h2><p class="muted">${k.subtitle}</p>${k.sections.map(s=>`<h3>${s[0]}</h3><p>${s[1]}</p>`).join("")}<div class="notice">Для практического применения сверяйте сведения с актуальными национальными клиническими рекомендациями.</div>`;
}
let activeTest=null;
function startTest(){
 const topic=$("testTopic").value,count=$("testCount").value;
 let pool=window.TEST_BANK.filter(q=>topic==="all"||q.topic===topic);
 if(!pool.length){alert("Для этой темы пока нет вопросов.");return;}
 pool=pool.sort(()=>Math.random()-.5);
 if(count!=="all")pool=pool.slice(0,Math.min(Number(count),pool.length));
 activeTest={items:pool,index:0,score:0,answered:false,answers:[]};
 $("testSetup").classList.add("hidden");$("testSummary").classList.add("hidden");$("testArea").classList.remove("hidden");renderQuestion();
}
function renderQuestion(){
 const t=activeTest;if(!t)return;const q=t.items[t.index];
 const pct=(t.index/t.items.length)*100;
 $("testArea").innerHTML=`<div class="test-topline"><span>Вопрос ${t.index+1} из ${t.items.length}</span><span>Правильных ответов: ${t.score}</span></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div><span class="eyebrow">${topicName(q.topic)}</span><div class="test-question">${q.q}</div><div id="answerList">${q.answers.map((a,i)=>`<button class="answer-option" data-answer="${i}">${String.fromCharCode(65+i)}. ${a}</button>`).join("")}</div><div id="testExplanation"></div><div class="test-nav"><button class="btn subtle" id="quitTest">Завершить тест</button><button class="btn primary" id="nextTest" disabled>${t.index===t.items.length-1?"Показать результат":"Следующий вопрос"}</button></div>`;
 document.querySelectorAll("[data-answer]").forEach(b=>b.addEventListener("click",()=>answer(Number(b.dataset.answer))));
 $("nextTest").addEventListener("click",nextQuestion);$("quitTest").addEventListener("click",()=>finishTest(true));
}
function topicName(t){return ({measles:"Корь",rubella:"Краснуха",mumps:"Эпидемический паротит",pertussis:"Коклюш",chickenpox:"Ветряная оспа",general:"Педиатрия и инфекционный контроль"})[t]||t;}
function answer(i){
 const t=activeTest;if(t.answered)return;t.answered=true;const q=t.items[t.index];const correct=i===q.correct;if(correct)t.score++;t.answers.push({q:q.q,selected:i,correct,why:q.why});
 document.querySelectorAll("[data-answer]").forEach((b,n)=>{b.disabled=true;if(n===q.correct)b.classList.add("correct");if(n===i&&!correct)b.classList.add("wrong");});
 $("testExplanation").innerHTML=`<div class="explanation"><b>${correct?"Верно!":"Ответ неверный."}</b> ${q.why}</div>`;$("nextTest").disabled=false;
}
function nextQuestion(){if(!activeTest||!activeTest.answered)return;if(activeTest.index<activeTest.items.length-1){activeTest.index++;activeTest.answered=false;renderQuestion();}else finishTest(false);}
function finishTest(aborted){
 const t=activeTest;if(!t)return;
 const attempted=t.answers.length,percent=attempted?Math.round(t.score/attempted*100):0;
 const record={date:new Date().toISOString(),score:t.score,total:attempted,percent,topic:topicName($("testTopic").value),aborted};
 const history=JSON.parse(localStorage.getItem("smartPediatricsHistory")||"[]");history.unshift(record);localStorage.setItem("smartPediatricsHistory",JSON.stringify(history.slice(0,30)));
 $("testArea").classList.add("hidden");$("testSummary").classList.remove("hidden");$("testSetup").classList.remove("hidden");
 $("testSummary").innerHTML=`<span class="eyebrow">РЕЗУЛЬТАТ ТЕСТИРОВАНИЯ</span><div class="score-number">${percent}%</div><h2>${aborted?"Тест завершён досрочно":"Тест завершён"}</h2><p>Правильных ответов: <b>${t.score} из ${attempted}</b>. ${attempted<t.items.length?"Неотвеченные вопросы не включены в процент.":""}</p><p>${percent>=85?"Отличный результат. Продолжайте углублять клиническое мышление.":percent>=65?"Хороший базовый результат. Повторите темы с ошибками.":"Рекомендуется повторить учебные материалы и пройти тест повторно."}</p><button class="btn primary" id="retryTest">Пройти ещё раз</button>`;
 $("retryTest").addEventListener("click",startTest);activeTest=null;renderProgress();
}
function renderProgress(){
 const h=JSON.parse(localStorage.getItem("smartPediatricsHistory")||"[]");
 $("progressContent").innerHTML=h.length?h.map(r=>`<div class="progress-row"><span>${new Date(r.date).toLocaleString("ru-RU")}<br><small class="muted">${r.topic}</small></span><b>${r.score}/${r.total} • ${r.percent}%</b></div>`).join(""):'<p>Пока нет результатов. Пройдите тест, чтобы увидеть историю обучения.</p>';
}
document.addEventListener("DOMContentLoaded",()=>{
 document.querySelectorAll("[data-view]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();navigate(a.dataset.view);}));
 document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.go)));
 $("menuToggle").addEventListener("click",()=>$("mainNav").classList.toggle("open"));
 $("caseSearch").addEventListener("input",renderCases);$("caseFilter").addEventListener("change",renderCases);
 $("knowledgeSearch").addEventListener("input",renderKnowledge);
 $("beginTest").addEventListener("click",startTest);
 $("clearProgress").addEventListener("click",()=>{if(confirm("Удалить локальную историю тестирования?")){localStorage.removeItem("smartPediatricsHistory");renderProgress();}});
 renderCases();renderKnowledge();
 if(location.hash){const v=location.hash.slice(1);if(["home","voice","cases","knowledge","tests","progress"].includes(v))navigate(v);}
});
})();