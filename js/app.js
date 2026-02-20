(function () {
  'use strict';

  const form = document.getElementById('greet-form');
  const nameInput = document.getElementById('name-input');
  const greetingOutput = document.getElementById('greeting-output');
  const animationLayer = document.getElementById('animation-layer');

  const ANIMATION_DURATION_MS = 3500;

  function clearAnimations() {
    animationLayer.innerHTML = '';
  }

  function runConfetti() {
    clearAnimations();
    const colors = ['#7c5cff', '#ff6b9d', '#ffd93d', '#6bcb77', '#4d96ff', '#ff9f43'];
    const count = 80;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.left = Math.random() * 100 + '%';
      el.style.width = (6 + Math.random() * 8) + 'px';
      el.style.height = el.style.width;
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
      el.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
      el.style.animation = `confettiFall ${2 + Math.random() * 2}s ease-out forwards`;
      el.style.animationDelay = Math.random() * 0.5 + 's';
      el.style.opacity = '0';
      el.style.setProperty('--tx', (Math.random() - 0.5) * 200 + 'px');
      el.style.setProperty('--rot', (Math.random() - 0.5) * 720 + 'deg');
      animationLayer.appendChild(el);
    }
    setTimeout(clearAnimations, ANIMATION_DURATION_MS);
  }

  function runPartyPopper() {
    clearAnimations();
    const centerX = 50;
    const centerY = 50;
    const colors = ['#ff6b9d', '#ffd93d', '#7c5cff', '#6bcb77', '#ff9f43'];
    const count = 60;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const velocity = 80 + Math.random() * 120;
      const tx = Math.cos(angle) * velocity;
      const ty = Math.sin(angle) * velocity;
      const el = document.createElement('div');
      el.className = 'popper-dot';
      el.style.left = centerX + '%';
      el.style.top = centerY + '%';
      el.style.width = (4 + Math.random() * 6) + 'px';
      el.style.height = el.style.width;
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
      el.style.borderRadius = '50%';
      el.style.animation = 'partyPopperOut 2s ease-out forwards';
      el.style.setProperty('--tx', tx + 'px');
      el.style.setProperty('--ty', ty + 'px');
      el.style.setProperty('--rot', (Math.random() - 0.5) * 360 + 'deg');
      animationLayer.appendChild(el);
    }
    setTimeout(clearAnimations, ANIMATION_DURATION_MS);
  }

  function runGlowingBurst() {
    clearAnimations();
    const el = document.createElement('div');
    el.className = 'burst';
    el.style.left = '50%';
    el.style.top = '50%';
    el.style.width = '200vmax';
    el.style.height = '200vmax';
    el.style.marginLeft = '-100vmax';
    el.style.marginTop = '-100vmax';
    el.style.borderRadius = '50%';
    el.style.background = 'radial-gradient(circle, rgba(124,92,255,0.5) 0%, rgba(255,107,157,0.3) 40%, transparent 70%)';
    el.style.animation = 'glowBurst 2.5s ease-out forwards';
    el.style.opacity = '0';
    animationLayer.appendChild(el);
    setTimeout(clearAnimations, ANIMATION_DURATION_MS);
  }

  function runFireworks() {
    clearAnimations();
    const colors = ['#ff6b9d', '#ffd93d', '#6bcb77', '#4d96ff'];
    const fireworkCount = 5;
    for (let f = 0; f < fireworkCount; f++) {
      const cx = 20 + Math.random() * 60;
      const cy = 20 + Math.random() * 50;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const dotCount = 30;
      for (let i = 0; i < dotCount; i++) {
        const angle = (Math.PI * 2 * i) / dotCount + Math.random();
        const dist = 40 + Math.random() * 80;
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist;
        const el = document.createElement('div');
        el.className = 'firework-dot';
        el.style.left = cx + '%';
        el.style.top = cy + '%';
        el.style.width = '4px';
        el.style.height = '4px';
        el.style.background = color;
        el.style.borderRadius = '50%';
        el.style.animation = 'fireworkExplode 2s ease-out forwards';
        el.style.animationDelay = f * 0.15 + 's';
        el.style.setProperty('--tx', tx + 'px');
        el.style.setProperty('--ty', ty + 'px');
        el.style.opacity = '0';
        animationLayer.appendChild(el);
      }
    }
    setTimeout(clearAnimations, ANIMATION_DURATION_MS);
  }

  const animations = [runConfetti, runPartyPopper, runGlowingBurst, runFireworks];

  function triggerRandomAnimation() {
    const idx = Math.floor(Math.random() * animations.length);
    animations[idx]();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = (nameInput.value || '').trim();
    greetingOutput.textContent = name ? 'Hello ' + name : 'Hello';
    greetingOutput.value = greetingOutput.textContent;
    triggerRandomAnimation();
  });

  // Expose for tests
  window.GreetApp = {
    getGreetingOutput: function () { return greetingOutput.textContent; },
    setName: function (v) { nameInput.value = v; },
    clickGreet: function () { form.requestSubmit(); },
    clearAnimations: clearAnimations,
    getAnimationLayer: function () { return animationLayer; },
    triggerAnimation: function (index) {
      if (index >= 0 && index < animations.length) animations[index]();
    },
  };
})();
