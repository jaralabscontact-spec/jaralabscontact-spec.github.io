'use strict';
const start=document.querySelector('#demo-start');
if(start){
 const frame=document.querySelector('#demo-frame'), placeholder=document.querySelector('#demo-placeholder');
 const restart=document.querySelector('#demo-restart'),level=document.querySelector('#demo-level'),status=document.querySelector('#demo-status');
 const english=start.dataset.lang==='en';
 let timeout;
 const message=(es,en)=>english?en:es;
 const load=()=>{
  status.textContent=message('Cargando la partida…','Loading your game…');
  placeholder.hidden=true;frame.hidden=false;restart.hidden=false;
  const src=new URL(start.dataset.src,location.href);if(location.protocol==='file:')src.pathname=src.pathname.replace(/index\.html$/,'offline.html');src.searchParams.set('lang',start.dataset.lang);src.searchParams.set('level',level.value);
  frame.src=src.href;
  clearTimeout(timeout);timeout=setTimeout(()=>{status.textContent=message('Si no aparece el tablero, pulsa Empezar nivel para reintentar.','If the board does not appear, press Start level to try again.');},25000);
 };
 start.addEventListener('click',load);restart.addEventListener('click',load);
 frame.addEventListener('load',()=>{clearTimeout(timeout);status.textContent=message('Selecciona una pila y después el destino.','Select a stack, then its destination.');});
 window.addEventListener('message',event=>{
  if(event.origin!==location.origin||event.source!==frame.contentWindow||event.data?.type!=='jaralabs-demo-complete'||event.data.game!==start.dataset.game)return;
  status.textContent=message('¡Tres niveles completados! Puedes seguir jugando en la versión Android.','Three levels complete! Keep playing with the Android version.');
 });
}
