const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');

function openProject(title, description) {
  modalTitle.textContent = title;
  modalDescription.textContent = description;
  modal.style.display = 'flex';
  modal.setAttribute('aria-hidden', 'false');
}

function closeProject() {
  modal.style.display = 'none';
  modal.setAttribute('aria-hidden', 'true');
}

window.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeProject();
  }
});

const observed = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.style.opacity = '1';
    entry.target.style.transform = 'translateY(0)';
    observer.unobserve(entry.target);
  });
}, {
  threshold: 0.18,
});

observed.forEach((element) => observer.observe(element));
