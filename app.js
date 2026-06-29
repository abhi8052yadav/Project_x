const yes = document.getElementById('yes');
const no = document.getElementById('no');
const resp = document.getElementById('response');

let moved = false;

// Move the 'No' button away on hover or mouseenter
no.addEventListener('mouseenter', avoid);
no.addEventListener('mousemove', avoid);
no.addEventListener('focus', avoid);

function avoid(e){
  if(moved) return;
  moved = true;
  const rect = no.getBoundingClientRect();
  const parentRect = no.parentElement.getBoundingClientRect();
  // decide a direction based on current position
  const shiftX = rect.left < parentRect.left + parentRect.width/2 ? 120 : -120;
  no.style.transition = 'transform 220ms cubic-bezier(.2,.9,.3,1)';
  no.style.transform = `translateX(${shiftX}px)`;
  // after moving keep it interactive but harder to click
  setTimeout(()=>{
    no.style.transform = '';
    // float to a new location using absolute positioning
    no.classList.add('moved');
    // after animation, allow it to be moved again later
    setTimeout(()=> moved = false, 500);
  },220);
}

// Prevent clicking No by swapping with Yes when clicked
no.addEventListener('click', (e)=>{
  // tiny playful swap
  const yesRect = yes.getBoundingClientRect();
  const noRect = no.getBoundingClientRect();
  yes.style.transform = 'scale(.95) translateY(-6px)';
  setTimeout(()=> yes.style.transform = '', 160);
});

// When Yes is clicked show emoji + message
yes.addEventListener('click', ()=>{
  resp.innerHTML = `
    <span class="smile">😊</span>
    <span class="message">love u to meri jaan</span>
  `;
  // optionally disable buttons
  yes.disabled = true;
  no.classList.add('hidden');
});

// Accessibility: allow keyboard users to try but still playful
no.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter' || e.key === ' ') {
    avoid();
    e.preventDefault();
  }
});
