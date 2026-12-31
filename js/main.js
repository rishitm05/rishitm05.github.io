document.getElementById('year').textContent = new Date().getFullYear();

// Highlight the current section in the menu
const menuLinks = document.querySelectorAll('.site-header nav a[href^="#"]');
if (menuLinks.length) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const id = entry.target.dataset.nav || entry.target.id;
      menuLinks.forEach(a => a.classList.toggle('current', a.hash === '#' + id));
    }
  }, { rootMargin: '-30% 0px -60% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => observer.observe(s));
}

// Quadcopter clip only plays while it is on screen
const flight = document.getElementById('flight');
if (flight) {
  const toggle = document.getElementById('flight-toggle');
  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const label = () => { toggle.textContent = flight.paused ? 'Play' : 'Pause'; };

  flight.addEventListener('play', label);
  flight.addEventListener('pause', label);
  toggle.addEventListener('click', () => {
    paused = !flight.paused;
    if (paused) flight.pause();
    else flight.play().catch(() => {});
  });
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !paused) flight.play().catch(() => {});
    else flight.pause();
  }, { threshold: 0.3 }).observe(flight);
  label();
}

const copyButton = document.getElementById('copy-email');
if (copyButton) {
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('rmadireddy05@gmail.com');
      copyButton.textContent = 'Copied';
    } catch {
      copyButton.textContent = 'Could not copy';
    }
    setTimeout(() => { copyButton.textContent = 'Copy'; }, 2000);
  });
}

// Pop-up for the earlier projects
const details = document.getElementById('details');
if (details) {
  const showProject = id => {
    const p = earlierProjects.find(project => project.id === id);
    document.getElementById('details-body').innerHTML = `
      <h2 id="details-title">${p.title}</h2>
      <p class="meta">${p.meta}</p>
      <p>${p.summary}</p>
      <ul>${p.points.map(point => `<li>${point}</li>`).join('')}</ul>
      <p class="tools">${p.tools}</p>
      <div class="buttons">
        <a href="${p.report}" target="_blank" rel="noopener" class="btn btn-main">Full report (PDF, ${p.pages})</a>
        <a href="${p.github}" target="_blank" rel="noopener" class="btn">GitHub</a>
      </div>
      <div class="figures">${p.images.map(([src, caption]) => `
        <figure>
          <a href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${caption}"></a>
          <figcaption>${caption}</figcaption>
        </figure>`).join('')}
      </div>`;
    details.showModal();
    details.scrollTop = 0;
  };

  document.querySelectorAll('[data-project]').forEach(button => {
    button.addEventListener('click', () => showProject(button.dataset.project));
  });
  details.querySelector('.close').addEventListener('click', () => details.close());
  details.addEventListener('click', event => {
    if (event.target === details) details.close();
  });
}
