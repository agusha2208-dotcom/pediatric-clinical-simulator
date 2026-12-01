(() => {
const scenarios={
 general:{opening:"Здравствуйте, доктор. У ребёнка третий день температура, кашель, насморк, а сегодня я заметила сыпь.",facts:{age:"6 лет",onset:"Температура появилась три дня назад, сыпь — сегодня утром.",fever:"Максимально дома измеряли около 38,7 °C.",rash:"Сначала несколько пятен на туловище, затем заметила элементы на руках. Нужно уточнить морфологию при осмотре.",cough:"Кашель сухой, насморк есть.",contact:"В группе детского сада несколько детей болели.",vaccine:"Прививочную карту сейчас не взяла, нужно проверить.",fluids:"Пьёт меньше обычного, мочился сегодня утром.",red:"Сейчас выраженной одышки и потери сознания не замечала."}},
 measles:{opening:"Доктор, у ребёнка высокая температура, кашель, насморк и появилась сыпь. Я волнуюсь.",facts:{age:"5 лет",onset:"Сначала несколько дней были температура и насморк, затем кашель и сыпь.",fever:"Температура поднималась выше 39 °C.",rash:"Сыпь заметила сначала на лице, затем она стала распространяться вниз.",cough:"Кашель и насморк выражены, глаза красные и слезятся.",contact:"В детском коллективе говорили о заболевшем ребёнке.",vaccine:"Не уверена, все ли дозы вакцины получены; карту нужно проверить.",fluids:"Пьёт меньше обычного.",red:"Если спросить, одышки не замечала, но ребёнок вялый."}},
 chickenpox:{opening:"У ребёнка появились зудящие пузырьки на коже, вчера была температура. Что это может быть?",facts:{age:"6 лет",onset:"Сначала появилась температура и недомогание, затем высыпания.",fever:"Температура была около 38 °C.",rash:"Есть пятнышки, маленькие пузырьки и уже подсыхающие корочки одновременно. Больше всего на туловище и голове.",cough:"Выраженного кашля нет.",contact:"В классе недавно болел ребёнок с похожей сыпью.",vaccine:"Не помню, прививали ли от ветряной оспы.",fluids:"Пьёт нормально, но плохо спит из-за зуда.",red:"Сильной головной боли и нарушения походки не замечала."}},
 mumps:{opening:"У ребёнка припухла область возле уха, больно жевать, была температура.",facts:{age:"8 лет",onset:"Припухлость появилась вчера, до этого было недомогание.",fever:"Температура около 38 °C.",rash:"Сыпи нет.",cough:"Кашля и насморка почти нет.",contact:"В школе был ребёнок с заболеванием слюнных желёз.",vaccine:"Прививочный статус не помню, нужно проверить.",fluids:"Пить может, но жевать больно.",red:"Сильной головной боли, рвоты и боли в животе пока нет."}},
 pertussis:{opening:"Доктор, ребёнок уже долго кашляет приступами, иногда до рвоты.",facts:{age:"4 года",onset:"Кашель продолжается около двух недель, приступы постепенно усиливаются.",fever:"Высокой температуры обычно нет.",rash:"Сыпи нет.",cough:"Приступами, иногда после кашля бывает рвота; иногда слышен шумный вдох.",contact:"У родственника несколько недель кашель.",vaccine:"Нужно проверить, все ли прививки по календарю получены.",fluids:"Между приступами пьёт, но после приступов устаёт.",red:"Посинения и остановок дыхания не замечала."}}
};
let active=false, current="general", asked=new Set(), recognition=null, transcriptBuffer="";
const $=id=>document.getElementById(id);
function addMessage(text,who){const box=$("chatMessages");const d=document.createElement("div");d.className="message "+who;d.textContent=text;box.appendChild(d);box.scrollTop=box.scrollHeight;}
function findFact(q){
 const s=q.toLowerCase();
 const map=[
  [["сколько лет","возраст","лет ребёнку","сколько ребёнку"],"age"],
  [["когда нач","сколько дней","начал","динамик","появил"],"onset"],
  [["температур","лихорад","жар"],"fever"],
  [["сып","пузыр","пятн","высып"],"rash"],
  [["каш","насморк","дых","одыш","глаза","конъюнктив"],"cough"],
  [["контакт","сад","школ","болел","заболевш"],"contact"],
  [["привив","вакцин","иммунизац"],"vaccine"],
  [["пьёт","пьет","моч","диурез","жидк","аппетит"],"fluids"],
  [["опасн","тревож","созн","судорог","головн","рвот","ходьб","посин"],"red"]
 ];
 for(const [keys,key] of map){if(keys.some(k=>s.includes(k)))return key;}
 return null;
}
function respond(text){
 if(!active)return;
 const q=text.trim();if(!q)return;
 addMessage(q,"student");
 const key=findFact(q);let reply;
 if(key){asked.add(key);reply="Мама: "+scenarios[current].facts[key];}
 else if(q.includes("здравствуйте")||q.includes("жалоб")) reply="Мама: Главное, что меня беспокоит, — "+scenarios[current].opening.replace(/^.*?у ребёнка/i,"у ребёнка");
 else if(q.includes("спасибо")||q.includes("понятно")) reply="Мама: Спасибо, доктор. Что нам нужно уточнить дальше?";
 else reply="Мама: Я не совсем поняла вопрос. Можете уточнить: вас интересует начало болезни, температура, сыпь, кашель, контакты, прививки или общее состояние ребёнка?";
 addMessage(reply,"mother");speak(reply);
}
function speak(text){if(!("speechSynthesis" in window))return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="ru-RU";u.rate=.95;window.speechSynthesis.speak(u);}
function start(){current=$("voiceScenario").value;active=true;asked.clear();$("chatMessages").innerHTML="";$("chatSubtitle").textContent="Сценарий: "+$("voiceScenario").selectedOptions[0].textContent;addMessage(scenarios[current].opening,"mother");$("voiceInput").disabled=false;$("sendVoice").disabled=false;$("listenVoice").disabled=false;$("finishVoice").disabled=false;$("voiceStatus").textContent="Консультация начата. Задавайте вопросы текстом или голосом.";$("voiceFeedback").innerHTML="";}
function reset(){active=false;asked.clear();if(recognition){try{recognition.stop()}catch(e){}}if(window.speechSynthesis)window.speechSynthesis.cancel();$("chatMessages").innerHTML='<div class="empty-chat">Нажмите «Начать консультацию», чтобы начать диалог.</div>';$("voiceInput").value="";$("voiceInput").disabled=true;$("sendVoice").disabled=true;$("listenVoice").disabled=true;$("finishVoice").disabled=true;$("voiceFeedback").innerHTML="";$("voiceStatus").textContent="Сценарий сброшен.";}
function send(){const input=$("voiceInput");const value=input.value;input.value="";respond(value);}
function listen(){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){$("voiceStatus").textContent="Распознавание речи не поддерживается этим браузером. Используйте текстовый ввод или Chrome/Edge.";return;}
 if(location.protocol!=="https:"&&location.hostname!=="localhost"){$("voiceStatus").textContent="Для микрофона нужен защищённый HTTPS-сайт.";return;}
 try{
  recognition=new SR();recognition.lang="ru-RU";recognition.interimResults=false;recognition.maxAlternatives=1;
  recognition.onstart=()=>$("voiceStatus").textContent="Слушаю… говорите после сигнала браузера.";
  recognition.onresult=e=>{const text=e.results[0][0].transcript;$("voiceInput").value=text;respond(text);$("voiceInput").value="";};
  recognition.onerror=e=>$("voiceStatus").textContent="Ошибка микрофона: "+e.error+". Проверьте разрешение сайта на использование микрофона.";
  recognition.onend=()=>{if(active)$("voiceStatus").textContent="Голосовой ввод завершён. Можно задать следующий вопрос.";};
  recognition.start();
 }catch(e){$("voiceStatus").textContent="Не удалось запустить микрофон. Разрешите доступ и попробуйте снова.";}
}
function finish(){
 if(!active)return;active=false;if(recognition){try{recognition.stop()}catch(e){}}
 const labels={age:"Возраст",onset:"Начало и динамика",fever:"Температура",rash:"Сыпь",cough:"Кашель/дыхательные симптомы",contact:"Эпидемиологический контакт",vaccine:"Вакцинация",fluids:"Питьё/диурез",red:"Тревожные признаки"};
 const got=[...asked].map(k=>labels[k]);const missing=Object.keys(labels).filter(k=>!asked.has(k)).map(k=>labels[k]);
 $("voiceFeedback").innerHTML=`<div class="feedback-box"><b>Учебный разбор консультации</b><p>Уточнено ${got.length} из ${Object.keys(labels).length} ключевых блоков анамнеза.</p><p><b>Собраны:</b> ${got.length?got.join(", "):"пока не собраны"}.</p><p><b>Стоит дополнительно уточнить:</b> ${missing.length?missing.join(", "):"все базовые блоки опрошены"}.</p><p>Следующий этап — очный осмотр, оценка тяжести, формирование дифференциального диагноза и выбор обследования по клиническому протоколу. Это автоматическая учебная обратная связь, а не оценка реальной консультации.</p></div>`;
 $("voiceStatus").textContent="Сценарий завершён.";
}
document.addEventListener("DOMContentLoaded",()=>{
 $("startVoice").addEventListener("click",start);$("resetVoice").addEventListener("click",reset);$("sendVoice").addEventListener("click",send);$("listenVoice").addEventListener("click",listen);$("finishVoice").addEventListener("click",finish);
 $("voiceInput").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();}});
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 $("voiceCapability").textContent=SR?"Распознавание речи доступно при разрешении микрофона.":"Распознавание речи не поддерживается браузером; текстовый диалог и озвучивание доступны отдельно.";
 $("stopSpeech").addEventListener("click",()=>{if(window.speechSynthesis)window.speechSynthesis.cancel();});
});
})();