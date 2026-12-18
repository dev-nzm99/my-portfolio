// Source-backed project content. Update this array to maintain both project grids.
const projects = [
  {
    id:'banglacompiler',
    name:'BanglaCompiler',
    category:'Programming language / compiler',
    group:'compiler',
    image:'assets/images/projects/banglacompiler.webp',
    alt:'Illustration of the Sohoj compiler pipeline from a Bangla source file to Python output',
    visualNote:'Pipeline illustration based on the repository.',
    description:'A C# source-to-source compiler for Sohoj, a small programming language using Bangla keywords, with runnable Python 3 output.',
    stack:['C#','.NET','Python 3'],
    features:['Bangla-script keywords and static numeric types','Lexing, parsing, semantic checks and Python code generation','CLI options for token inspection, AST and validation'],
    problem:'Explore how programming language concepts can be expressed through Bangla keywords and translated into a widely available runtime.',
    implementation:'A C# command-line entry point orchestrates lexical analysis, AST construction, semantic checking and Python source generation. The project folders separate each compiler stage and unified diagnostic reporting.',
    status:'Public university compiler-design project (CSE-4114); source available on GitHub.',
    contribution:'Nazmul is listed among the repository contributors; this is a collaborative project.',
    github:'https://github.com/dev-nzm99/BanglaCompiler'
  },
  {
    id:'lubeacon',
    name:'LUBeacon',
    category:'Mobile application / education',
    group:'mobile',
    image:'assets/images/projects/lubeacon.webp',
    original:'assets/images/projects/lubeacon-original.jpg',
    alt:'Original LUBeacon app login screen displayed in a phone frame',
    visualNote:'Original screenshot from the LUBeacon repository.',
    description:'A Flutter-based attendance system for Leading University using QR codes and Bluetooth Low Energy proximity detection.',
    stack:['Flutter','Dart','Firebase','BLE'],
    features:['QR and BLE attendance sessions','Teacher and student workflows','Attendance reports and Excel export'],
    problem:'Reduce manual attendance recording and make classroom attendance easier to manage for students and teachers.',
    implementation:'The Flutter application initializes Firebase and organizes its core, data, routes and screens into separate modules. The repository documents Firebase Auth and Firestore, QR scanning and generation, BLE scanning and broadcasting, and report export.',
    status:'Public project with a documented web demo and app screenshots.',
    contribution:'Nazmul is listed among the repository contributors; the repository is collaborative.',
    github:'https://github.com/dev-nzm99/LUBeacon',
    demo:'https://smart-presence-orcin.vercel.app'
  },
  {
    id:'riddly',
    name:'Riddly',
    category:'Mobile application / learning',
    group:'mobile',
    image:'assets/images/projects/riddly.webp',
    original:'assets/images/projects/riddly-original.png',
    alt:'Original Riddly home screen showing Flutter learning topics',
    visualNote:'Original screenshot from the Riddly repository.',
    description:'An educational Flutter app that helps developers practice Flutter fundamentals through flashcards and interactive quizzes.',
    stack:['Flutter','Dart'],
    features:['Flashcards for Flutter fundamentals','Topic-based timed quizzes','Answer feedback and score results'],
    problem:'Turn Flutter learning topics into short, engaging practice sessions with immediate feedback.',
    implementation:'The code separates models, views and widgets. The quiz screen uses a StatefulWidget, a 20-second timer and PageController to track questions, validate selections, maintain scores and navigate to results.',
    status:'Public learning project; source and screenshots available on GitHub.',
    contribution:'Nazmul is listed as the repository contributor.',
    github:'https://github.com/dev-nzm99/Riddly'
  }
];

const tags = values => '<ul class="tech-tags" aria-label="Technology stack">' + values.map(value => '<li>'+value+'</li>').join('') + '</ul>';
const projectCard = (project, full) => `
  <div class="col-12 col-md-6 col-lg-4">
    <article class="project-card ${full ? 'project-card-wide' : ''}" id="${project.id}">
      <img class="project-image" src="${project.image}" alt="${project.alt}" width="1120" height="670">
      <div class="project-body">
        <span class="project-cat">${project.category}</span>
        <h3>${project.name}</h3>
        <p>${project.description}</p>
        ${tags(project.stack)}
        ${full ? '<ul class="key-list">'+project.features.map(feature=>'<li>'+feature+'</li>').join('')+'</ul>' : ''}
        <div class="project-actions">
          <a class="btn-site btn-outline-site" href="${project.github}" target="_blank" rel="noopener noreferrer"><i class="bi bi-github" aria-hidden="true"></i> GitHub</a>
          ${full && project.demo ? '<a class="btn-site btn-outline-site" target="_blank" rel="noopener noreferrer" href="'+project.demo+'">Demo <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i></a>' : ''}
          <button type="button" class="btn-site btn-text" data-project="${project.id}">Details <i class="bi bi-arrow-up-right" aria-hidden="true"></i></button>
        </div>
      </div>
    </article>
  </div>`;

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('[data-project-grid]');
  if (!grid) return;
  const full = grid.dataset.projectGrid === 'all';
  const dialog = document.querySelector('#project-dialog');
  const dialogTitle = dialog.querySelector('#project-dialog-title');
  const body = dialog.querySelector('.dialog-content');
  let lastButton;
  const render = (group='all') => {
    grid.innerHTML = projects.filter(project => group==='all' || project.group===group).map(project => projectCard(project, full)).join('');
    document.querySelector('#project-count')?.replaceChildren(String(grid.children.length) + ' projects');
  };
  render();
  grid.addEventListener('click', event => {
    const button = event.target.closest('[data-project]');
    if (!button) return;
    const project = projects.find(p => p.id===button.dataset.project);
    if (!project) return;
    lastButton = button;
    dialogTitle.textContent = project.name;
    body.innerHTML = `
      <img class="cover" src="${project.image}" alt="${project.alt}">
      <p class="small">${project.visualNote}</p>
      <p>${project.description}</p>
      ${tags(project.stack)}
      <h3>Problem addressed</h3><p>${project.problem}</p>
      <h3>Key features</h3><ul class="bullets">${project.features.map(f=>'<li>'+f+'</li>').join('')}</ul>
      <h3>Implementation</h3><p>${project.implementation}</p>
      <h3>Status & contribution</h3><p>${project.status} ${project.contribution}</p>
      <div class="button-row">
        <a class="btn-site btn-primary-site" href="${project.github}" target="_blank" rel="noopener noreferrer"><i class="bi bi-github" aria-hidden="true"></i> View source</a>
        ${project.demo ? '<a class="btn-site btn-outline-site" href="'+project.demo+'" target="_blank" rel="noopener noreferrer">Open demo <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i></a>' : ''}
        ${project.original ? '<a class="btn-site btn-outline-site" href="'+project.original+'" target="_blank" rel="noopener">Original screenshot</a>' : ''}
      </div>`;
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => lastButton?.focus());
  document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      render(button.dataset.filter);
    });
  });
});
