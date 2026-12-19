const tracks = [
  {
    id: "it",
    title: "Intro to IT",
    shortTitle: "IT foundations",
    icon: "⌘",
    color: "#eaf1ff",
    accent: "#5575c8",
    description: "Get comfortable with computers, the internet, and staying safe online.",
    lessons: [
      {
        id: "it-hardware",
        title: "What's inside a computer?",
        time: "5 min",
        summary: "Meet the parts that work together to turn your clicks into useful things.",
        learn: "A computer takes in input, processes it, stores information, and gives you output. The CPU does calculations and follows instructions. RAM holds the information you're using right now; storage keeps files when the computer is off.",
        example: "Keyboard → CPU works on your text → RAM keeps it handy → screen shows the words",
        practice: "Open your device settings and find how much memory (RAM) and storage your device has. Which number is larger?",
        quiz: [
          { prompt: "Which component temporarily holds information your computer is using right now?", choices: ["The CPU", "RAM", "A monitor"], answer: 1, explanation: "RAM is short-term working memory. It clears when the device powers off." },
          { prompt: "What is the CPU's main job?", choices: ["Follow instructions and process data", "Keep files forever", "Connect a keyboard"], answer: 0, explanation: "The CPU processes data and carries out program instructions." }
        ]
      },
      {
        id: "it-internet",
        title: "How the internet works",
        time: "6 min",
        summary: "See how your device finds and talks to websites around the world.",
        learn: "The internet is a network of connected devices. When you visit a website, your browser asks a server for its files. DNS looks up the human-friendly domain name and finds the server's IP address. Data travels in small packets and is put back together by your browser.",
        example: "You type a website address → DNS finds its server → the server sends page files back",
        practice: "Visit a website you use often. Find its domain name in the address bar, then point out which part is the page's protocol (http or https).",
        quiz: [
          { prompt: "What does DNS help your device do?", choices: ["Translate a domain name into an IP address", "Make your Wi-Fi faster", "Store your browser history"], answer: 0, explanation: "DNS looks up the IP address associated with a domain name." },
          { prompt: "Where do website files usually come from when you load a page?", choices: ["Your keyboard", "A web server", "The screen"], answer: 1, explanation: "A web server sends the page files your browser requests." }
        ]
      },
      {
        id: "it-security",
        title: "Staying safe online",
        time: "5 min",
        summary: "Build a few simple habits that make your accounts much harder to break into.",
        learn: "A strong password is long, unique, and hard to guess. A password manager can create and remember one for every account. Multi-factor authentication (MFA) adds another check, like a code or security key, so a password alone isn't enough.",
        example: "Unique password + password manager + MFA = a much safer account",
        practice: "Turn on MFA for one account you care about. In its security settings, look for 'two-step verification' or 'multi-factor authentication.'",
        quiz: [
          { prompt: "Why should you use a different password for each account?", choices: ["It makes passwords easier to type", "A leak from one site won't unlock your other accounts", "Websites require it"], answer: 1, explanation: "Unique passwords keep one website's data breach from putting your other accounts at risk." },
          { prompt: "What extra protection does MFA add?", choices: ["A second proof that it's really you", "More storage space", "A faster internet connection"], answer: 0, explanation: "MFA asks for another verification step beyond your password." }
        ]
      }
    ]
  },
  {
    id: "web",
    title: "Web Development",
    shortTitle: "Web development",
    icon: "〈/〉",
    color: "#fff0e9",
    accent: "#d27651",
    description: "Build the structure, style, and behavior behind the websites you use.",
    lessons: [
      {
        id: "web-html",
        title: "Your first HTML page",
        time: "6 min",
        summary: "Use HTML to give a page meaningful structure and content.",
        learn: "HTML describes what content means. Elements are written with tags: a heading uses <h1>, a paragraph uses <p>, and a link uses <a>. Put page content inside <body>, and use a descriptive alt attribute for helpful image text.",
        example: "<h1>Hello, world!</h1>\n<p>I made this page.</p>\n<a href=\"https://example.com\">Visit a site</a>",
        practice: "Create a page with one heading, a short paragraph about something you like, and a link to a useful website. Try opening the file in your browser.",
        quiz: [
          { prompt: "Which tag is used for a paragraph?", choices: ["<p>", "<img>", "<title>"], answer: 0, explanation: "The <p> element represents a paragraph." },
          { prompt: "What does the href attribute on a link provide?", choices: ["The link's destination", "The text color", "A page heading"], answer: 0, explanation: "href tells a link where to go." }
        ]
      },
      {
        id: "web-css",
        title: "Make it yours with CSS",
        time: "7 min",
        summary: "Add colors, spacing, and layout so your page feels like yours.",
        learn: "CSS controls how HTML looks. A rule has a selector and declarations. The selector chooses elements; each declaration is a property and a value. For example, `p { color: teal; }` changes paragraph text color.",
        example: "h1 {\n  color: #26735d;\n  font-size: 2rem;\n}",
        practice: "Add a CSS rule that gives your page a background color and adds space around its content. Change the color until it feels right.",
        quiz: [
          { prompt: "In a CSS rule, what does the selector do?", choices: ["Chooses which elements to style", "Creates a new web page", "Sends information to a server"], answer: 0, explanation: "The selector targets the elements that receive the style declarations." },
          { prompt: "Which CSS property changes the text color?", choices: ["background", "color", "font"], answer: 1, explanation: "The `color` property sets the foreground text color." }
        ]
      },
      {
        id: "web-javascript",
        title: "Add a little JavaScript",
        time: "7 min",
        summary: "Make a page respond when someone clicks, types, or interacts.",
        learn: "JavaScript adds behavior to a page. You can listen for an event, like a button click, then update the page. A `const` variable gives a value a name, and `document.querySelector()` finds an element in the page.",
        example: "const button = document.querySelector(\"button\");\nbutton.addEventListener(\"click\", () => {\n  alert(\"Nice click!\");\n});",
        practice: "Add a button to your page and write a click handler that changes a paragraph's text. You can use `textContent` to update the words.",
        quiz: [
          { prompt: "What is an event listener for?", choices: ["Responding when something happens, like a click", "Changing a site's domain name", "Styling every heading"], answer: 0, explanation: "Event listeners run code in response to events like clicks or key presses." },
          { prompt: "Which method can find an element using a CSS selector?", choices: ["document.querySelector()", "window.style()", "page.findColor()"], answer: 0, explanation: "`document.querySelector()` returns the first element matching a CSS selector." }
        ]
      }
    ]
  },
  {
    id: "sheets",
    title: "Google Sheets",
    shortTitle: "Google Sheets",
    icon: "▦",
    color: "#eaf5e9",
    accent: "#4b9461",
    description: "Organize information, calculate totals, and make your data easier to understand.",
    lessons: [
      {
        id: "sheets-layout",
        title: "Cells, rows & columns",
        time: "5 min",
        summary: "Get to know the spreadsheet grid and make a tidy little table.",
        learn: "A spreadsheet is a grid. Columns have letters, rows have numbers, and each cell has an address made from both—like A1 or C4. A range describes several cells, such as A1:A5. Clear column headings make a sheet easier to read.",
        example: "A1 = column A, row 1\nA1:C1 = cells A1 through C1",
        practice: "Start a reading list with columns for Book, Author, and Pages. Add three books and bold the headings.",
        quiz: [
          { prompt: "What does the cell address B3 refer to?", choices: ["Column B, row 3", "Row B, column 3", "The third sheet"], answer: 0, explanation: "A cell address gives the column letter first, followed by its row number." },
          { prompt: "Which address describes the cells A1 through A5?", choices: ["A1:A5", "A1-A5", "A1,5"], answer: 0, explanation: "A colon between two cell addresses describes a range." }
        ]
      },
      {
        id: "sheets-formulas",
        title: "Formulas that do the math",
        time: "7 min",
        summary: "Let the sheet calculate for you with formulas and handy functions.",
        learn: "Formulas start with an equals sign. Use `=A1+B1` to add two cells. Functions are ready-made formulas: `SUM` adds a range, and `AVERAGE` finds its mean. When the input cells change, the result updates automatically.",
        example: "=SUM(C2:C10)\n=AVERAGE(B2:B6)",
        practice: "Add prices to your table, then use `=SUM(C2:C4)` to calculate the total. Change a price and notice the result update.",
        quiz: [
          { prompt: "How does a spreadsheet know that an entry is a formula?", choices: ["It starts with =", "It contains a number", "It is in column A"], answer: 0, explanation: "Spreadsheet formulas begin with an equals sign." },
          { prompt: "Which function adds all the values in a range?", choices: ["COUNT", "SUM", "AVERAGE"], answer: 1, explanation: "SUM adds the values in the cells you give it." }
        ]
      },
      {
        id: "sheets-charts",
        title: "Show your data with charts",
        time: "6 min",
        summary: "Turn a list of numbers into a picture people can understand at a glance.",
        learn: "Charts make patterns easier to spot. A bar chart is useful for comparing groups; a line chart shows a trend over time. Give your data clear labels first, select the cells, then choose Insert → Chart and pick a chart type.",
        example: "Compare favorite snacks → bar chart\nTrack savings each month → line chart",
        practice: "Make a small table of your three favorite songs and their play counts. Select it, insert a chart, and try a bar chart.",
        quiz: [
          { prompt: "Which chart is a good choice for showing a trend over time?", choices: ["Line chart", "Pie chart", "One giant cell"], answer: 0, explanation: "A line chart makes changes and trends over time easy to see." },
          { prompt: "What should you do before inserting a chart?", choices: ["Select the data you want to show", "Delete the column headings", "Turn off the sheet"], answer: 0, explanation: "Select the relevant data first so Sheets knows what the chart should display." }
        ]
      }
    ]
  },
  {
    id: "cpp",
    title: "C++",
    shortTitle: "C++ basics",
    icon: "{ }",
    color: "#f0eefa",
    accent: "#7966ad",
    description: "Write your first programs with variables, decisions, and reusable code.",
    lessons: [
      {
        id: "cpp-variables",
        title: "Values & variables",
        time: "6 min",
        summary: "Give information a name and use it in a tiny C++ program.",
        learn: "A variable stores a value with a type. `int` holds whole numbers, `double` holds decimal numbers, and `std::string` holds text. Use `std::cout` to print and include `<iostream>` to use it.",
        example: "#include <iostream>\n\nint main() {\n  int age = 18;\n  std::cout << age;\n  return 0;\n}",
        practice: "Change the example to store a number you like in a variable, then print it with `std::cout`.",
        quiz: [
          { prompt: "Which C++ type is a good fit for a whole number?", choices: ["int", "std::string", "bool only"], answer: 0, explanation: "`int` represents whole numbers." },
          { prompt: "What does `std::cout` do?", choices: ["Prints output", "Creates a variable", "Ends the program immediately"], answer: 0, explanation: "`std::cout` sends output, usually to the terminal." }
        ]
      },
      {
        id: "cpp-decisions",
        title: "Make decisions & repeat",
        time: "8 min",
        summary: "Use conditions and loops to make your program respond and repeat.",
        learn: "An `if` statement runs code only when its condition is true. A `for` loop repeats code. In `for (int i = 0; i < 3; i++)`, `i` starts at 0, increases by one, and the loop stops before it reaches 3.",
        example: "for (int i = 0; i < 3; i++) {\n  std::cout << i << \"\\n\";\n}",
        practice: "Change the loop so it counts from 1 to 5. Try adding an `if` statement that prints a special message when `i` equals 3.",
        quiz: [
          { prompt: "What is an `if` statement used for?", choices: ["Run code when a condition is true", "Repeat code a fixed number of times", "Name a file"], answer: 0, explanation: "An `if` statement checks a condition before running its code." },
          { prompt: "How many times does `for (int i = 0; i < 3; i++)` run?", choices: ["2 times", "3 times", "4 times"], answer: 1, explanation: "It runs for i = 0, 1, and 2, then stops when i reaches 3." }
        ]
      },
      {
        id: "cpp-functions",
        title: "Put code in a function",
        time: "7 min",
        summary: "Bundle a useful action into a function you can call again.",
        learn: "A function is a named block of code. It can accept inputs called parameters and return a result. `void` means the function does not return a value. Defining a function once lets you call it wherever you need that action.",
        example: "void sayHello() {\n  std::cout << \"Hello!\\n\";\n}\n\nint main() {\n  sayHello();\n  return 0;\n}",
        practice: "Write a `void` function that prints a favorite greeting. Call it twice from `main()`.",
        quiz: [
          { prompt: "Why put repeated steps into a function?", choices: ["You can reuse the named code", "It makes variables disappear", "Functions replace the compiler"], answer: 0, explanation: "A function gives a reusable name to a block of code." },
          { prompt: "What does `void` mean in a function declaration?", choices: ["The function returns no value", "The function always returns zero", "The function runs forever"], answer: 0, explanation: "`void` indicates that the function does not return a value." }
        ]
      }
    ]
  }
];

const storageKey = "bytewise-progress-v1";
const selectionKey = "bytewise-selection-v1";
const trackList = document.querySelector("#track-list");
const trackOverview = document.querySelector("#track-overview");
const lessonList = document.querySelector("#lesson-list");
const lessonContent = document.querySelector("#lesson-content");
const searchInput = document.querySelector("#lesson-search");
const toast = document.querySelector("#toast");
let toastTimer;
const state = { activeTrackId: tracks[0].id, activeLessonId: tracks[0].lessons[0].id, search: "", completed: loadProgress() };

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (!Array.isArray(saved) || !saved.every((id) => typeof id === "string")) {
      throw new Error("Saved progress has an unexpected format.");
    }
    return new Set(saved);
  } catch (error) {
    if (error instanceof SyntaxError) {
      showToast("Saved progress could not be read, so this session starts fresh.");
    } else if (error.name === "SecurityError") {
      showToast("Your browser blocked saved progress. Lessons still work for this session.");
    } else {
      showToast("Saved progress could not be loaded. Lessons still work for this session.");
    }
    return new Set();
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify([...state.completed]));
    return true;
  } catch {
    showToast("Progress couldn't be saved by this browser. You can keep learning in this session.");
    return false;
  }
}

function loadSelection() {
  try {
    const saved = JSON.parse(localStorage.getItem(selectionKey) || "null");
    const track = tracks.find((item) => item.id === saved?.trackId);
    if (track?.lessons.some((lesson) => lesson.id === saved.lessonId)) return saved;
  } catch {
    showToast("Your last lesson could not be restored. Choose any lesson to get started.");
  }
  return null;
}

function saveSelection() {
  try {
    localStorage.setItem(selectionKey, JSON.stringify({
      trackId: state.activeTrackId,
      lessonId: state.activeLessonId
    }));
  } catch {
    showToast("Your last lesson couldn't be saved by this browser.");
  }
}

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 4000);
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function getTrack(trackId = state.activeTrackId) {
  return tracks.find((track) => track.id === trackId);
}

function getCompletedCount(track) {
  return track.lessons.filter((lesson) => state.completed.has(lesson.id)).length;
}

function renderTracks() {
  trackList.innerHTML = tracks.map((track) => {
    const count = getCompletedCount(track);
    return `<button class="track-nav-button" type="button" data-track="${track.id}" aria-current="${track.id === state.activeTrackId}"><span class="track-icon" style="background:${track.color};color:${track.accent}">${track.icon}</span><span class="track-nav-copy"><b>${track.shortTitle}</b><small>${count} of ${track.lessons.length} lessons</small></span><span class="track-count">${count}/${track.lessons.length}</span></button>`;
  }).join("");

  document.querySelector("#track-cards").innerHTML = tracks.map((track) => `
    <a class="track-card" href="#learn" data-track="${track.id}">
      <span class="track-card-icon" style="background:${track.color};color:${track.accent}">${track.icon}</span>
      <span class="track-card-arrow" aria-hidden="true">↗</span>
      <h3>${track.title}</h3>
      <p>${track.description}</p>
      <small>${getCompletedCount(track)}/${track.lessons.length} LESSONS COMPLETE</small>
    </a>`).join("");
  document.querySelector("#streak-label").textContent = state.completed.size
    ? `${state.completed.size} lesson${state.completed.size === 1 ? "" : "s"} completed`
    : "Your first lesson awaits";
}

function renderOverview(track) {
  const completed = getCompletedCount(track);
  const percentage = Math.round(completed / track.lessons.length * 100);
  trackOverview.innerHTML = `
    <span class="overview-icon" style="background:${track.color};color:${track.accent}">${track.icon}</span>
    <div class="overview-copy"><h3>${track.title}</h3><p>${track.description}</p></div>
    <div class="progress-wrap"><div class="progress-label"><span>PROGRESS</span><span>${percentage}%</span></div><div class="progress-track" role="progressbar" aria-label="${track.title} progress" aria-valuenow="${percentage}" aria-valuemin="0" aria-valuemax="100"><div class="progress-fill" style="width:${percentage}%"></div></div></div>`;
}

function renderLessonList(track) {
  const query = state.search.trim().toLowerCase();
  if (query) {
    const matches = tracks.flatMap((item) => item.lessons
      .filter((lesson) => `${item.title} ${item.description} ${lesson.title} ${lesson.summary}`.toLowerCase().includes(query))
      .map((lesson) => ({ track: item, lesson })));
    if (!matches.length) {
      lessonList.innerHTML = `<p class="empty-search">No lessons match “${escapeHtml(state.search)}”. Try a different search.</p>`;
      return;
    }
    lessonList.innerHTML = matches.map(({ track: matchTrack, lesson }) => `
      <button class="lesson-nav ${state.completed.has(lesson.id) ? "is-complete" : ""}" type="button" data-track="${matchTrack.id}" data-lesson="${lesson.id}" aria-current="${matchTrack.id === state.activeTrackId && lesson.id === state.activeLessonId}">
        <span class="lesson-status">${state.completed.has(lesson.id) ? "✓" : "↗"}</span><span class="lesson-nav-copy"><b>${lesson.title}</b><small>${matchTrack.title} · ${lesson.time}</small></span>
      </button>`).join("");
    return;
  }

  lessonList.innerHTML = track.lessons.map((lesson, index) => `
    <button class="lesson-nav ${state.completed.has(lesson.id) ? "is-complete" : ""}" type="button" data-track="${track.id}" data-lesson="${lesson.id}" aria-current="${lesson.id === state.activeLessonId}">
      <span class="lesson-status">${state.completed.has(lesson.id) ? "✓" : String(index + 1).padStart(2, "0")}</span><span class="lesson-nav-copy"><b>${lesson.title}</b><small>${lesson.time} · quiz</small></span>
    </button>`).join("");
}

function renderLesson(track, lesson) {
  if (!lesson) {
    lessonContent.innerHTML = `<div class="empty-search">Pick a lesson to get started.</div>`;
    return;
  }
  const done = state.completed.has(lesson.id);
  const isLast = track.lessons.at(-1).id === lesson.id;
  const example = escapeHtml(lesson.example);
  const lessonText = escapeHtml(lesson.learn).replace(/`([^`]+)`/g, "<code>$1</code>");
  const questions = lesson.quiz.map((question, index) => `
    <fieldset class="question">
      <legend>${index + 1}. ${escapeHtml(question.prompt)}</legend>
      ${question.choices.map((choice, choiceIndex) => `<label class="answer-option"><input type="radio" name="answer-${index}" value="${choiceIndex}" required><span>${escapeHtml(choice)}</span></label>`).join("")}
    </fieldset>`).join("");
  lessonContent.innerHTML = `
    <p class="lesson-kicker">${track.title.toUpperCase()} &nbsp;·&nbsp; ${lesson.time.toUpperCase()}</p>
    <h3>${lesson.title}</h3>
    <p class="lesson-summary">${lesson.summary}</p>
    <section class="learn-box"><h4>💡 The idea</h4><p>${lessonText}</p><code class="lesson-code">${example}</code></section>
    <section class="practice-box"><h4><span aria-hidden="true">✳</span> Try it yourself</h4><p>${escapeHtml(lesson.practice)}</p></section>
    ${done
      ? `<div class="quiz-feedback is-correct" role="status">Lesson complete — nicely done! Your progress is saved on this device.</div><button class="quiz-submit continue-button" type="button">${isLast ? "Explore another track" : "Next lesson →"}</button>`
      : `<form class="quiz-box" id="lesson-quiz"><h4>Quick check</h4><p>Choose an answer for each question. Get them right to complete this lesson.</p>${questions}<button class="quiz-submit" type="submit">Check my answers</button><p class="quiz-feedback" id="quiz-feedback" aria-live="polite"></p></form>`}`;
}

function render() {
  const track = getTrack();
  const lesson = track.lessons.find((item) => item.id === state.activeLessonId) || track.lessons[0];
  state.activeLessonId = lesson.id;
  renderTracks();
  renderOverview(track);
  renderLessonList(track);
  renderLesson(track, lesson);
}

document.addEventListener("click", (event) => {
  const trackButton = event.target.closest("[data-track]");
  if (trackButton && !trackButton.dataset.lesson) {
    state.activeTrackId = trackButton.dataset.track;
    state.activeLessonId = getTrack().lessons[0].id;
    state.search = "";
    searchInput.value = "";
    if (trackButton.classList.contains("track-card")) {
      document.querySelector("#learn").scrollIntoView({ behavior: "smooth" });
    }
    render();
    saveSelection();
    return;
  }
  if (trackButton?.dataset.lesson) {
    state.activeTrackId = trackButton.dataset.track;
    state.activeLessonId = trackButton.dataset.lesson;
    state.search = "";
    searchInput.value = "";
    render();
    saveSelection();
  }

  if (event.target.closest(".continue-button")) {
    const track = getTrack();
    const currentIndex = track.lessons.findIndex((lesson) => lesson.id === state.activeLessonId);
    if (currentIndex < track.lessons.length - 1) {
      state.activeLessonId = track.lessons[currentIndex + 1].id;
      render();
    } else {
      const nextTrack = tracks[(tracks.findIndex((item) => item.id === track.id) + 1) % tracks.length];
      state.activeTrackId = nextTrack.id;
      state.activeLessonId = nextTrack.lessons[0].id;
      render();
    }
    saveSelection();
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.id !== "lesson-quiz") return;
  event.preventDefault();
  const track = getTrack();
  const lesson = track.lessons.find((item) => item.id === state.activeLessonId);
  const formData = new FormData(event.target);
  const feedback = document.querySelector("#quiz-feedback");
  const wrong = [];

  lesson.quiz.forEach((question, index) => {
    if (Number(formData.get(`answer-${index}`)) !== question.answer) {
      wrong.push(`${index + 1}. ${question.explanation}`);
    }
  });

  if (wrong.length) {
    feedback.textContent = `Not quite yet. ${wrong.join(" ")}`;
    feedback.className = "quiz-feedback is-wrong";
    return;
  }

  state.completed.add(lesson.id);
  saveProgress();
  renderTracks();
  renderOverview(track);
  renderLessonList(track);
  const isLast = track.lessons.at(-1).id === lesson.id;
  lessonContent.querySelector(".quiz-box").outerHTML = `
    <div class="quiz-feedback is-correct" role="status">Perfect—all answers are right. Lesson complete, and your progress is saved on this device.</div>
    <button class="quiz-submit continue-button" type="button">${isLast ? "Explore another track" : "Next lesson →"}</button>`;
});

searchInput.addEventListener("input", () => {
  state.search = searchInput.value;
  renderLessonList(getTrack());
});

const rememberedSelection = loadSelection();
if (rememberedSelection) {
  state.activeTrackId = rememberedSelection.trackId;
  state.activeLessonId = rememberedSelection.lessonId;
}
render();
