/* e.bookss – shared script */

/* ---------- Mobile menu ---------- */
const menuBtn = document.getElementById("menuBtn");
const navList = document.getElementById("navList");
if (menuBtn && navList) {
  menuBtn.addEventListener("click", () => navList.classList.toggle("open"));
}

/* ---------- Footer year ---------- */
const yr = document.getElementById("year");
if (yr) yr.textContent = new Date().getFullYear();

/* ---------- Book data ---------- */
// sem: suggested semester (course outlines differ by university, so treat as a guide)
const BOOKS = [
  // Literary studies foundations
  { title: "A Glossary of Literary Terms", author: "M. H. Abrams & Geoffrey Galt Harpham", cat: "Literary Theory", sem: 1, desc: "Standard reference for literary terms every English student needs." },
  { title: "The Norton Anthology of English Literature", author: "Stephen Greenblatt (Ed.)", cat: "Anthology", sem: 1, desc: "Comprehensive anthology covering English literature across the centuries." },
  { title: "The Norton Introduction to Poetry", author: "J. Paul Hunter et al.", cat: "Poetry", sem: 1, desc: "Introduces poetic forms, devices and close reading of poems." },
  { title: "Practical English Usage", author: "Michael Swan", cat: "Language Skills", sem: 1, desc: "Clear guide to grammar and usage problems in everyday English." },
  { title: "Academic Writing for Graduate Students", author: "John M. Swales & Christine B. Feak", cat: "Language Skills", sem: 2, desc: "Essential for essay, report and academic writing skills." },

  // Fiction and drama
  { title: "Pride and Prejudice", author: "Jane Austen", cat: "Fiction", sem: 2, desc: "Classic novel of manners, marriage and class in Regency England." },
  { title: "Wuthering Heights", author: "Emily Brontë", cat: "Fiction", sem: 3, desc: "Gothic novel of passion and revenge on the Yorkshire moors." },
  { title: "Heart of Darkness", author: "Joseph Conrad", cat: "Fiction", sem: 4, desc: "Novella exploring colonialism, morality and the human psyche." },
  { title: "Things Fall Apart", author: "Chinua Achebe", cat: "Fiction", sem: 6, desc: "Landmark African novel about colonial encounter and cultural change." },
  { title: "Midnight's Children", author: "Salman Rushdie", cat: "Fiction", sem: 7, desc: "Postcolonial novel interweaving India's independence with personal history." },
  { title: "Macbeth", author: "William Shakespeare", cat: "Drama", sem: 2, desc: "Tragedy of ambition, power and guilt." },
  { title: "Hamlet", author: "William Shakespeare", cat: "Drama", sem: 3, desc: "Shakespeare's tragedy of revenge, madness and mortality." },
  { title: "Death of a Salesman", author: "Arthur Miller", cat: "Drama", sem: 5, desc: "Modern American tragedy about the cost of the American Dream." },
  { title: "Waiting for Godot", author: "Samuel Beckett", cat: "Drama", sem: 5, desc: "Key work of the Theatre of the Absurd." },

  // Linguistics
  { title: "The Study of Language", author: "George Yule", cat: "Linguistics", sem: 1, desc: "Accessible introduction to the core areas of linguistics." },
  { title: "English Phonetics and Phonology", author: "Peter Roach", cat: "Linguistics", sem: 2, desc: "Practical course on English sounds, stress and intonation." },
  { title: "A Course in Phonetics", author: "Peter Ladefoged & Keith Johnson", cat: "Linguistics", sem: 3, desc: "Detailed study of speech sounds and transcription." },
  { title: "Analysing English Sentences", author: "Andrew Radford", cat: "Linguistics", sem: 4, desc: "Introduces syntax and sentence structure analysis." },
  { title: "Contemporary Linguistics: An Introduction", author: "William O'Grady et al.", cat: "Linguistics", sem: 3, desc: "Covers phonology, morphology, syntax, semantics and more." },
  { title: "An Introduction to Sociolinguistics", author: "Ronald Wardhaugh", cat: "Linguistics", sem: 5, desc: "Language in relation to society, identity and variation." },
  { title: "Discourse Analysis", author: "Gillian Brown & George Yule", cat: "Linguistics", sem: 6, desc: "How language works beyond the sentence in real contexts." },
  { title: "Stylistics: A Resource Book for Students", author: "Paul Simpson", cat: "Linguistics", sem: 6, desc: "Applies linguistic analysis to literary texts." },

  // Theory and criticism
  { title: "Literary Theory: An Introduction", author: "Terry Eagleton", cat: "Literary Theory", sem: 5, desc: "Critical overview of major movements in literary theory." },
  { title: "Beginning Theory", author: "Peter Barry", cat: "Literary Theory", sem: 5, desc: "Beginner-friendly guide to literary and cultural theory." },
  { title: "Practical Criticism", author: "I. A. Richards", cat: "Literary Theory", sem: 4, desc: "Foundational study of close reading and interpretation." },
  { title: "Orientalism", author: "Edward W. Said", cat: "Postcolonial", sem: 7, desc: "Influential analysis of Western representations of the East." },
  { title: "The Location of Culture", author: "Homi K. Bhabha", cat: "Postcolonial", sem: 8, desc: "Key text on hybridity, ambivalence and postcolonial identity." },

  // Research, ELT, translation
  { title: "Research Methods in Applied Linguistics", author: "Zoltán Dörnyei", cat: "Research & ELT", sem: 7, desc: "Guide to quantitative, qualitative and mixed-method research." },
  { title: "The Practice of English Language Teaching", author: "Jeremy Harmer", cat: "Research & ELT", sem: 6, desc: "Popular handbook on classroom methods and lesson planning." },
  { title: "Teaching by Principles", author: "H. Douglas Brown", cat: "Research & ELT", sem: 6, desc: "Interactive approach to language pedagogy." },
  { title: "Translation Studies", author: "Susan Bassnett", cat: "Research & ELT", sem: 8, desc: "Introduces the theory and practice of translation." }
];

/* ---------- Helpers ---------- */
const getSaved = () => {
  try { return JSON.parse(localStorage.getItem("ebookss_saved")) || []; }
  catch (e) { return []; }
};
const setSaved = (list) => {
  try { localStorage.setItem("ebookss_saved", JSON.stringify(list)); } catch (e) {}
};
const ordinal = (n) => ["", "1st", "2nd", "3rd"][n] || n + "th";
const q = (s) => encodeURIComponent(s);

/* ---------- Books page ---------- */
const grid = document.getElementById("bookGrid");
if (grid) {
  const search = document.getElementById("search");
  const semSel = document.getElementById("semester");
  const catSel = document.getElementById("category");
  const info = document.getElementById("resultInfo");
  const empty = document.getElementById("empty");
  const savedOnly = document.getElementById("savedOnly");

  // fill category list
  [...new Set(BOOKS.map((b) => b.cat))].sort().forEach((c) => {
    const o = document.createElement("option");
    o.value = c; o.textContent = c;
    catSel.appendChild(o);
  });

  // semester from URL (?sem=3)
  const params = new URLSearchParams(location.search);
  if (params.get("sem")) semSel.value = params.get("sem");

  function render() {
    const term = search.value.trim().toLowerCase();
    const saved = getSaved();
    const list = BOOKS.filter((b) => {
      const text = (b.title + " " + b.author + " " + b.cat).toLowerCase();
      return (!term || text.includes(term)) &&
             (!semSel.value || String(b.sem) === semSel.value) &&
             (!catSel.value || b.cat === catSel.value) &&
             (!savedOnly.checked || saved.includes(b.title));
    });

    grid.innerHTML = list.map((b) => {
      const isSaved = saved.includes(b.title);
      const query = q(b.title + " " + b.author);
      return `
      <article class="card book">
        <div class="tags"><span class="tag sem">${ordinal(b.sem)} Semester</span><span class="tag">${b.cat}</span></div>
        <h3>${b.title}</h3>
        <div class="author">${b.author}</div>
        <p class="desc">${b.desc}</p>
        <div class="actions">
          <a class="btn-sm" target="_blank" rel="noopener" href="https://www.google.com/search?q=${query}+book">Search Book</a>
          <a class="btn-sm" target="_blank" rel="noopener" href="https://www.google.com/search?q=${query}+pdf">Find PDF</a>
          <button class="btn-sm ${isSaved ? "saved" : ""}" data-title="${b.title.replace(/"/g, "&quot;")}">${isSaved ? "★ Saved" : "☆ Save"}</button>
        </div>
      </article>`;
    }).join("");

    info.textContent = `Showing ${list.length} of ${BOOKS.length} books`;
    empty.style.display = list.length ? "none" : "block";
  }

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-title]");
    if (!btn) return;
    const title = btn.dataset.title;
    let saved = getSaved();
    saved = saved.includes(title) ? saved.filter((t) => t !== title) : [...saved, title];
    setSaved(saved);
    render();
  });

  [search, semSel, catSel, savedOnly].forEach((el) =>
    el.addEventListener("input", render)
  );
  render();
}

/* ---------- Home: counters ---------- */
const bookCount = document.getElementById("bookCount");
if (bookCount) bookCount.textContent = BOOKS.length + "+";
const catCount = document.getElementById("catCount");
if (catCount) catCount.textContent = new Set(BOOKS.map((b) => b.cat)).size;

/* ---------- About: contact form (opens email app) ---------- */
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const msg = form.message.value.trim();
    const subject = q("e.bookss: book suggestion from " + name);
    const body = q(msg + "\n\n— " + name + " (" + form.email.value.trim() + ")");
    // Replace with your own email address:
    window.location.href = `mailto:your-email@example.com?subject=${subject}&body=${body}`;
    document.getElementById("formMsg").style.display = "block";
    form.reset();
  });
}
