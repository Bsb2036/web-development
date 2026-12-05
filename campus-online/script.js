const assignments = [
  {
    title: 'Build your first web page',
    topic: 'HTML',
    description: 'A personal introduction, built from the ground up.',
    duration: '45 min',
    goal: 'Create a personal introduction page with a clear, meaningful HTML structure.',
    requirements: ['Include a page title, one main heading, and a short introduction.', 'Add sections for your interests and learning goals using appropriate headings.', 'Include an ordered list, an unordered list, and a descriptive link.'],
    deliverable: 'An index.html file that opens correctly in the browser.'
  },
  {
    title: 'Create a course timetable',
    topic: 'HTML',
    description: 'Organize a week of classes with accessible tables.',
    duration: '40 min',
    goal: 'Present a weekly class schedule as a readable, accessible HTML table.',
    requirements: ['Add a caption that describes the timetable.', 'Use table head and body sections with row and column headers.', 'Use scope attributes to connect headers to their cells.'],
    deliverable: 'A timetable page containing at least five days and three time slots.'
  },
  {
    title: 'Design a registration form',
    topic: 'HTML',
    description: 'Practice labels, input types, and native validation.',
    duration: '60 min',
    goal: 'Build a demo workshop registration form without transmitting or storing any visitor information.',
    requirements: ['Include labeled name and email fields, a workshop selector, and a fieldset of preferences.', 'Use required attributes and suitable input types for native validation.', 'Prevent submission and display a local confirmation; do not use an external endpoint.'],
    deliverable: 'A browser-only form demo. Test with fictional information only.'
  },
  {
    title: 'Style a personal profile',
    topic: 'CSS',
    description: 'Bring a simple profile to life with type and spacing.',
    duration: '50 min',
    goal: 'Turn your introduction page into a cohesive profile using an external stylesheet.',
    requirements: ['Define a small palette and reusable spacing values with CSS custom properties.', 'Establish clear heading sizes, comfortable line height, and a readable content width.', 'Give links visible hover and keyboard focus states.'],
    deliverable: 'Your HTML page and a linked stylesheet, with no inline styles.'
  },
  {
    title: 'Build a responsive landing page',
    topic: 'CSS',
    description: 'Make a flexible layout for screens of every size.',
    duration: '90 min',
    goal: 'Create a landing page for an invented campus club that adapts to narrow and wide screens.',
    requirements: ['Include navigation, an introduction, an events section, and a footer.', 'Use Flexbox or Grid for the main layout rather than fixed positioning.', 'Test at 360px, 768px, and 1280px wide; remove horizontal overflow.'],
    deliverable: 'A responsive HTML and CSS page with readable text at every tested width.'
  },
  {
    title: 'Create a CSS Grid gallery',
    topic: 'CSS',
    description: 'Explore columns, gaps, and image composition.',
    duration: '60 min',
    goal: 'Arrange a collection of six project previews in an adaptable gallery.',
    requirements: ['Use CSS Grid with columns that respond to the available space.', 'Give images meaningful alternative text and explicit dimensions or aspect ratios.', 'Include project captions and maintain a logical reading order on mobile.'],
    deliverable: 'A gallery page that reflows without changing the HTML order.'
  },
  {
    title: 'Make an interactive calculator',
    topic: 'JavaScript',
    description: 'Put functions, events, and input handling to work.',
    duration: '75 min',
    goal: 'Build a two-number calculator using JavaScript functions and DOM events.',
    requirements: ['Support addition, subtraction, multiplication, and division.', 'Validate empty and non-numeric inputs, and handle division by zero.', 'Display the result on the page and announce updates with a live region.'],
    deliverable: 'A working browser calculator with labeled inputs and helpful error messages.'
  },
  {
    title: 'Build a task list',
    topic: 'JavaScript',
    description: 'Add, complete, and remove tasks using the DOM.',
    duration: '90 min',
    goal: 'Create a small task manager that keeps its state on the current page.',
    requirements: ['Add a task through a labeled field and reject blank entries.', 'Allow tasks to be marked complete and removed with keyboard-operable controls.', 'Show a remaining-task count and a useful empty state.'],
    deliverable: 'A task list demo. It is fine for tasks to reset when the page reloads.'
  },
  {
    title: 'Create a quiz application',
    topic: 'JavaScript',
    description: 'Combine arrays, state, and feedback in one project.',
    duration: '120 min',
    goal: 'Build a five-question web development quiz with an end-of-quiz result.',
    requirements: ['Store the questions and answer choices in an array of objects.', 'Allow one answer per question and explain the correct choice after submission.', 'Display the final score and provide a restart button that resets all quiz state.'],
    deliverable: 'A complete quiz that can be finished and restarted without reloading.'
  }
];

const list = document.querySelector('.assignment-list');
const search = document.querySelector('#assignment-search');
const filters = document.querySelectorAll('.topic-filters button[data-topic]');
const resultCount = document.querySelector('#results-count');
const emptyState = document.querySelector('.empty-state');
let activeTopic = 'all';

const chevron = '<svg class="chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
const topicSymbols = { HTML: '&lt;/&gt;', CSS: '#', JavaScript: 'JS' };

// All assignment content is local sample data; no account or network access is used.
assignments.forEach((assignment, index) => {
  const item = document.createElement('details');
  item.dataset.topic = assignment.topic;
  item.dataset.search = [assignment.title, assignment.topic, assignment.description, assignment.goal, ...assignment.requirements, assignment.deliverable].join(' ').toLowerCase();
  item.innerHTML = `
    <summary>
      <span class="assignment-number">${String(index + 1).padStart(2, '0')}</span>
      <span class="assignment-icon" aria-hidden="true">${topicSymbols[assignment.topic]}</span>
      <span class="assignment-info"><span class="assignment-title">${assignment.title}</span><span class="assignment-description">${assignment.description}</span></span>
      <span class="assignment-meta"><span class="topic-badge topic-${assignment.topic.toLowerCase()}">${assignment.topic}</span><span class="duration" aria-label="Estimated time: ${assignment.duration}">${assignment.duration}</span></span>
      ${chevron}
    </summary>
    <div class="assignment-brief">
      <h3>Your challenge</h3><p>${assignment.goal}</p>
      <h3>What to include</h3><ul>${assignment.requirements.map(requirement => `<li>${requirement}</li>`).join('')}</ul>
      <p class="deliverable"><strong>Deliverable:</strong> ${assignment.deliverable}</p>
    </div>`;
  list.append(item);
});

function filterAssignments() {
  const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let count = 0;
  list.querySelectorAll('details').forEach(item => {
    const topicMatches = activeTopic === 'all' || item.dataset.topic === activeTopic;
    const searchMatches = terms.every(term => item.dataset.search.includes(term));
    item.hidden = !(topicMatches && searchMatches);
    if (!item.hidden) count++;
  });
  filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.topic === activeTopic)));
  resultCount.textContent = `${count} assignment${count === 1 ? '' : 's'}${activeTopic === 'all' && terms.length === 0 ? '' : ' found'}`;
  emptyState.hidden = count !== 0;
  list.hidden = count === 0;
}

search.addEventListener('input', filterAssignments);
filters.forEach(button => {
  button.addEventListener('click', () => {
    activeTopic = button.dataset.topic;
    filterAssignments();
  });
});

document.querySelector('#clear-filters').addEventListener('click', () => {
  activeTopic = 'all';
  search.value = '';
  filterAssignments();
  search.focus();
});

filterAssignments();
