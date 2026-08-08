const work = [
  {
    title: 'Returns Reduction Platform',
    category: 'Distributed Systems / Customer Experience',
    description: 'Led architecture and development work across multiple services and teams for systems designed to reduce customer returns and improve the returns experience. The program generated significant annual business impact.',
    highlights: ['Cross-team system architecture', 'Large-scale AWS services', 'Distributed workflows', 'Operational monitoring', 'High business impact'],
    tags: ['Java', 'AWS', 'Distributed Systems', 'System Design', 'CloudWatch']
  },
  {
    title: 'AI Concierge',
    category: 'AI / Agentic Systems',
    description: 'Designed agent profiles, APIs, and orchestration patterns for conversational AI experiences focused on scenarios such as travel and special occasions.',
    highlights: ['Agent architecture', 'Tool/API integration', 'Agent profiles', 'Conversational systems', 'AI product design'],
    tags: ['LLMs', 'Agents', 'APIs', 'AWS', 'Java']
  },
  {
    title: 'Grocery Catalog Intelligence',
    category: 'Serverless / Automation',
    description: 'Built serverless systems to identify and address catalog quality problems involving product information, imagery, pricing, and other customer-facing data.',
    highlights: ['Event-driven architecture', 'Automated quality detection', 'Serverless processing', 'Operational tooling'],
    tags: ['AWS Lambda', 'Java', 'AWS', 'Event-driven']
  },
  {
    title: 'Perishable Inventory Prioritization',
    category: 'Operations / Distributed Systems',
    description: 'Worked on systems that helped fulfillment center workers prioritize inventory with limited shelf life, improving operational decision making for perishable products.',
    highlights: ['Operational decision support', 'Worker-facing workflows', 'Distributed services', 'Production reliability'],
    tags: ['Java', 'AWS', 'Distributed Systems']
  }
];

const projects = [
  { title:'AI Gym', status:'Building', description:'An AI-powered training companion that creates workouts based on goals, previous sessions, available equipment, recovery, and progress.', tags:['AI','Agents','Fitness','React'] },
  { title:'Personal Finance Simulator', status:'Prototype', description:'A personal financial dashboard for modeling income, RSUs, expenses, investments, debt payoff strategies, and “what if?” scenarios.', tags:['SwiftUI','Supabase','Plaid','Finance'] },
  { title:'Agent Experiments', status:'Ongoing', description:'Experiments with coding agents, multi-agent workflows, CLI agents, context management, and AI-assisted software development.', tags:['Agents','LLMs','Kiro','Claude','MCP'] },
  { title:'Robotics Experiments', status:'Exploring', description:'Experiments combining software, AI, computer vision, and robotics using platforms such as Raspberry Pi and NVIDIA Jetson.', tags:['Robotics','Computer Vision','AI','Python'] }
];

const workGrid = document.querySelector('#workGrid');
const projectGrid = document.querySelector('#projectGrid');
const dialog = document.querySelector('#caseStudyDialog');
const dialogContent = document.querySelector('#dialogContent');

workGrid.innerHTML = work.map((item, index) => `
  <article class="work-card reveal" tabindex="0" role="button" aria-label="Open case study: ${item.title}" data-index="${index}">
    <span class="number">0${index + 1}</span>
    <div class="category">${item.category}</div>
    <h3>${item.title}</h3>
    <p>${item.description}</p>
    <div class="card-footer">
      <div class="tags">${item.tags.slice(0,3).map(tag => `<span>${tag}</span>`).join('')}</div>
      <span class="arrow">↗</span>
    </div>
  </article>
`).join('');

projectGrid.innerHTML = projects.map(item => `
  <article class="project-card reveal">
    <div class="project-top"><span class="tiny">PERSONAL PROJECT</span><span class="status">${item.status}</span></div>
    <h3>${item.title}</h3>
    <p>${item.description}</p>
    <div class="tags">${item.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
  </article>
`).join('');

function openCaseStudy(index) {
  const item = work[index];
  dialogContent.innerHTML = `
    <div class="dialog-inner">
      <div class="category">${item.category}</div>
      <h2>${item.title}</h2>
      <p>${item.description}</p>
      <h3>Highlights</h3>
      <ul>${item.highlights.map(h => `<li>${h}</li>`).join('')}</ul>
      <div class="tags" style="margin-top:28px">${item.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
    </div>`;
  dialog.showModal();
}

document.querySelectorAll('.work-card').forEach(card => {
  card.addEventListener('click', () => openCaseStudy(Number(card.dataset.index)));
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openCaseStudy(Number(card.dataset.index)); });
});

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

const themeToggle = document.querySelector('#themeToggle');
const savedTheme = localStorage.getItem('theme');
if (savedTheme) document.documentElement.dataset.theme = savedTheme;
themeToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
});

const menuToggle = document.querySelector('#menuToggle');
const mobileNav = document.querySelector('#mobileNav');
menuToggle.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', open);
});
mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
}, { threshold:.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const navLinks = [...document.querySelectorAll('.desktop-nav a')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin:'-35% 0px -55% 0px', threshold:0 });
sections.forEach(s => sectionObserver.observe(s));

document.querySelector('#year').textContent = new Date().getFullYear();