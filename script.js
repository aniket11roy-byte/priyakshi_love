const overlay = document.getElementById('multi-step-overlay');
const steps = Array.from(document.querySelectorAll('.step'));
const step1 = document.getElementById('step-1');
const step2 = document.getElementById('step-2');
const step3 = document.getElementById('step-3');
const stepNo = document.getElementById('step-no');
const mainContent = document.getElementById('main-content');
const btnReadyYes = document.getElementById('btn-ready-yes');
const btnReadyNo = document.getElementById('btn-ready-no');
const btnLightOn = document.getElementById('btn-light-on');
const btnMusicYes = document.getElementById('btn-music-yes');
const btnMusicNo = document.getElementById('btn-music-no');
const audio = document.getElementById('romantic-audio');

// Multi-step logic
function goToStep(stepToShow) {
  steps.forEach(s => s.classList.add('hidden'));
  stepToShow.classList.remove('hidden');
}
goToStep(step1);

btnReadyYes.addEventListener('click', () => { goToStep(step2); });
btnReadyNo.addEventListener('click', () => {
  goToStep(stepNo);
  setTimeout(()=>{ overlay.classList.add('hidden'); }, 3500);
});

// Turn on light: make vibrant and show next step with balloons
btnLightOn.addEventListener('click', () => {
  document.body.classList.add('vibrant');
  mainContent.classList.add('vibrant');
  spawnBalloons();
  goToStep(step3);
});

// Song page
btnMusicYes.addEventListener('click', () => {
  overlay.classList.add('hidden');
  mainContent.classList.remove('hidden');
  setTimeout(() => { audio.play(); }, 200);
});

btnMusicNo.addEventListener('click', () => {
  overlay.classList.add('hidden');
  mainContent.classList.remove('hidden');
});

// Heart animation
function createHeart() {
  const heart=document.createElement('div');
  heart.classList.add('heart');
  heart.style.left=`${Math.random()*100}vw`;
  heart.style.top='100vh';
  heart.style.animationDuration=`${4+Math.random()*2.5}s`;
  document.querySelector('.heart-bg').appendChild(heart);
  setTimeout(()=>heart.remove(),5500);
}
setInterval(createHeart,260);

// Balloons decoration
function spawnBalloons() {
  const balloonBg = document.querySelector('.balloon-bg');
  if(!balloonBg) return;
  for(let i=0; i<8; i++) {
    let b=document.createElement('div');
    b.className='balloon';
    b.style.left=`${10+Math.random()*80}vw`;
    b.style.top='110vh';
    b.style.background= 
      `radial-gradient(circle at 60% 30%, #ffd1e3 55%, 
        ${randomColor()} 100%)`;
    b.style.animationDelay = `${Math.random()*4.5}s`;
    balloonBg.appendChild(b);
    setTimeout(()=>{b.remove();},9000);
  }
}
function randomColor(){
  const c=['#ff8dc7','#ffb728','#c07cff','#60f7c1','#ff636e','#9df6ff','#ffe08b'];
  return c[Math.floor(Math.random()*c.length)];
}
