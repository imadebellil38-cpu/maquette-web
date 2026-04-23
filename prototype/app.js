// L'Empire — Shared prototype JS
// Handles dev nav active state and basic interactions

(function() {
  // Mark active link in dev nav based on current page
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.dev-nav a').forEach(link => {
    if (link.getAttribute('href') === path) {
      link.classList.add('active');
    }
  });
})();

// Onboarding state
window.Onboarding = {
  step: 0,
  total: 5,
  answers: {},
  next() {
    if (this.step < this.total - 1) {
      this.step++;
      this.render();
    } else {
      window.location.href = 'profile-result.html';
    }
  },
  prev() {
    if (this.step > 0) {
      this.step--;
      this.render();
    }
  },
  answer(key, value) {
    this.answers[key] = value;
  },
  render() {
    // Update progress
    const progress = document.querySelector('.onboarding-progress-fill');
    if (progress) {
      progress.style.transform = `scaleX(${(this.step + 1) / this.total})`;
    }
    const counter = document.querySelector('.onboarding-counter');
    if (counter) {
      counter.textContent = String(this.step + 1).padStart(2, '0') + ' / ' + String(this.total).padStart(2, '0');
    }
    // Show current step
    document.querySelectorAll('.q-step').forEach((el, i) => {
      el.style.display = i === this.step ? 'block' : 'none';
    });
  }
};

// Stage hover preview
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.floor-locked').forEach(el => {
    el.addEventListener('click', (e) => {
      const lockMsg = el.querySelector('.lock-preview');
      if (lockMsg) {
        lockMsg.classList.toggle('open');
      }
    });
  });
});
