// Floating hearts, music control, and small UX helpers
document.addEventListener('DOMContentLoaded', ()=>{

  // hearts
  const heartContainer = document.body;
  function spawnHeart(){
    const el = document.createElement('div');
    el.className = 'float-heart';
    el.textContent = ['❤','💗','💞'][Math.floor(Math.random()*3)];
    el.style.left = (5 + Math.random()*90) + 'vw';
    el.style.fontSize = (14 + Math.random()*28) + 'px';
    el.style.animationDuration = (5 + Math.random()*6) + 's';
    el.style.color = (Math.random()>0.5) ? 'rgba(255,102,204,0.95)' : 'rgba(180,102,255,0.95)';
    heartContainer.appendChild(el);
    setTimeout(()=> el.remove(), 12000);
  }
  setInterval(spawnHeart, 450);

  // music
  const audio = document.getElementById('bgAudio');
  const playBtn = document.getElementById('playBtn');
  const musicToggle = document.getElementById('musicToggle');
  const musicLabel = document.getElementById('musicLabel');

  function updateLabel(){ musicLabel.textContent = audio.paused ? 'Play' : 'Pause'; }
  audio.volume = 0.65; audio.pause();
  playBtn && playBtn.addEventListener('click', ()=>{
    if(audio.paused) audio.play().catch(()=>{}); else audio.pause();
    updateLabel();
  });
  musicToggle && musicToggle.addEventListener('click', ()=>{
    if(audio.paused) audio.play().catch(()=>{}); else audio.pause();
    updateLabel();
  });
  audio.addEventListener('play', updateLabel);
  audio.addEventListener('pause', updateLabel);

});
