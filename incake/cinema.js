// The site edition starts at the first product scene. The masthead and
// the opening line belong to the page and never move with the film.
(() => {
 const stage = home.querySelector('.pinned');
 const compact = matchMedia('(max-aspect-ratio: 4/5)');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const heading = stage.querySelector('h1');
 const cue = stage.querySelector('.cue');
 const toggle = $('#toggle-film');
 const seek = $('#seek-film');
 let onStage=false, pausedByUser=false, failed=false, queued=false, hideTimer;
 let currentEdition='', carryTime=null;
 const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
 function hint(){
  cinema.classList.add('show-tools');
  clearTimeout(hideTimer);
  hideTimer=setTimeout(()=>cinema.classList.remove('show-tools'),1900);
 }
 function progress(){
  const t=carryTime??film.currentTime;
  seek.value=t;
  seek.setAttribute('aria-valuetext',clock(t)+' / 0:50');
  seek.style.setProperty('--played', t*2+'%');
  $('#time-film').textContent=clock(t)+' / 0:50';
 }
 function update(){
  const label=film.ended?tr('重播','Replay'):film.paused?tr('播放','Play'):tr('暂停','Pause');
  toggle.setAttribute('aria-label',label);
  toggle.title=label;
  seek.setAttribute('aria-label',tr('影片进度','Film position'));
  cinema.classList.toggle('is-paused',film.paused);
  progress();
 }
 function start(){
  if(carryTime!==null)return;
  failed=false;
  film.muted=true;
  film.play().catch(error=>{
   if(error.name!=='AbortError'&&onStage){failed=true;update();hint()}
  });
 }
 function changeEdition(){
  if(document.fullscreenElement||film.webkitDisplayingFullscreen)return;
  const name=(compact.matches?'tall':'wide')+tr('','-en');
  if(name===currentEdition)return;
  carryTime=carryTime??film.currentTime;
  failed=false;
  currentEdition=name;
  film.poster='film/'+name+'.jpg';
  film.onloadedmetadata=()=>{
   if(currentEdition!==name)return;
   const position=carryTime??0;
   carryTime=null;
   if(position>0)film.currentTime=Math.min(film.duration,position);
   update();
   if(onStage&&!pausedByUser&&position<film.duration)start();
  };
  film.src='film/'+name+'.mp4';
  film.load();
 }
 function sync(){
  queued=false;
  if(document.fullscreenElement||film.webkitDisplayingFullscreen)return;
  changeEdition();
  const bounds=home.getBoundingClientRect(), height=stage.offsetHeight;
  const distance=Math.max(0,-bounds.top);
  const ratio=Math.min(1,distance/(height*.71));
  // Both elements occupy the same continuous vertical track. A short
  // scroll leaves the heading and the start of the film visible together.
  const entrance=1-ratio;
  heading.style.transform='translate3d(0,'+(-distance)+'px,0)';
  cinema.style.transform='translate3d(0,'+(height*.82*entrance*(reduced.matches?1:.74+.26*entrance))+'px,0)';
  cue.style.opacity=String(Math.max(0,1-ratio*7));
  const playedTo=reduced.matches?distance/height:ratio;
  const visible=playedTo>=.75&&bounds.bottom>=height*.55;
  cinema.inert=!visible;
  cinema.setAttribute('aria-hidden',String(!visible));
  const playingArea=visible&&!document.hidden;
  if(playingArea&&carryTime!==null&&film.readyState===0&&film.paused&&!pausedByUser){film.preload='auto'}
  if(playingArea!==onStage){
   onStage=playingArea;
   if(onStage){
    if(!pausedByUser&&!film.ended&&!failed&&carryTime===null)start()
   }else film.pause()
  }
  if(distance<2&&(film.currentTime>0||carryTime>0)){
   if(carryTime!==null)carryTime=0;
   film.currentTime=0;pausedByUser=false;failed=false
  }
 }
 function queue(){if(!queued){queued=true;requestAnimationFrame(sync)}}
 function togglePlayback(){
  if(!onStage)return;
  if(film.paused||film.ended){
   if(film.ended)film.currentTime=0;
   pausedByUser=false;start()
  }else{pausedByUser=true;film.pause()}
  hint()
 }
 toggle.onclick=togglePlayback;
 film.addEventListener('click',togglePlayback);
 seek.oninput=()=>{if(carryTime!==null)carryTime=+seek.value;else film.currentTime=+seek.value;progress();hint()};
 cinema.addEventListener('pointermove',hint);
 cinema.addEventListener('keydown',ev=>{
  if(ev.key===' '&&ev.target!==toggle){ev.preventDefault();togglePlayback()}
 });
 for(const name of ['play','pause','ended','loadedmetadata'])film.addEventListener(name,update);
 film.addEventListener('timeupdate',progress);
 window.addEventListener('scroll',queue,{passive:true});
 window.addEventListener('resize',queue);
 window.addEventListener('pageshow',queue);
 document.addEventListener('visibilitychange',sync);
 document.addEventListener('fullscreenchange',queue);
 document.addEventListener('incake-language',()=>{changeEdition();update()});
 compact.addEventListener('change',queue);
 sync();update()
})();
