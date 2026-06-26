// ==========================
// Mobile menu
// ==========================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// ==========================
// Get Started Button Scroll
// ==========================
const getStartedBtn = document.getElementById("getStartedBtn");
const searchSection = document.getElementById("searchSection");

getStartedBtn.addEventListener("click", () => {
  searchSection.scrollIntoView({ behavior: "smooth" });
});

// ==========================
// Scroll Reveal Animation
// ==========================
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  revealElements.forEach((el) => {
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 120;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// ==========================
// Search Data
// ==========================
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resetBtn = document.getElementById("resetBtn");
const searchStatus = document.getElementById("searchStatus");
const searchResultsGrid = document.getElementById("searchResultsGrid");

const freelancerCards = document.querySelectorAll("#freelancerCards .card");
const jobCards = document.querySelectorAll("#jobCards .job-card");

// ==========================
// Project Modal
// ==========================
const projectModal = document.getElementById("projectModal");
const closeModal = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalSkills = document.getElementById("modalSkills");
const modalBudget = document.getElementById("modalBudget");
const modalDeadline = document.getElementById("modalDeadline");
const modalClient = document.getElementById("modalClient");
const applyBtn = document.getElementById("applyBtn");

function openProjectModal(data) {
  modalTitle.textContent = data.title || "Project";
  modalDesc.textContent = data.desc || "Project details not available.";
  modalSkills.textContent = data.skills || "N/A";
  modalBudget.textContent = data.budget || "N/A";
  modalDeadline.textContent = data.deadline || "N/A";
  modalClient.textContent = data.client || "N/A";

  projectModal.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  projectModal.classList.remove("show");
  document.body.style.overflow = "auto";
}

closeModal.addEventListener("click", closeProjectModal);
projectModal.addEventListener("click", (e) => {
  if (e.target === projectModal) closeProjectModal();
});

applyBtn.addEventListener("click", () => {
  alert("Application submitted successfully! Client will contact you soon.");
  closeProjectModal();
});

// ==========================
// Open job card directly
// ==========================
jobCards.forEach((card) => {
  card.addEventListener("click", () => {
    openProjectModal({
      title: card.dataset.title,
      desc: card.dataset.desc,
      skills: card.dataset.skills,
      budget: card.dataset.budget,
      deadline: card.dataset.deadline,
      client: card.dataset.client,
    });
  });
});

// ==========================
// Search Function
// ==========================
function performSearch() {
  const query = searchInput.value.trim().toLowerCase();
  searchResultsGrid.innerHTML = "";

  if (query === "") {
    searchStatus.innerHTML = "Please type something to search.";
    searchStatus.style.color = "#dc2626";
    return;
  }

  let results = [];

  // freelancers search
  freelancerCards.forEach((card) => {
    const searchText =
      (card.dataset.skill || "").toLowerCase() +
      " " +
      card.innerText.toLowerCase();

    if (searchText.includes(query)) {
      results.push({
        type: "freelancer",
        title: card.querySelector("h3").innerText,
        role: card.querySelector("p").innerText,
        desc: card.querySelector("span").innerText,
        skills: card.dataset.skill,
      });
    }
  });

  // jobs search
  jobCards.forEach((card) => {
    const searchText =
      (card.dataset.job || "").toLowerCase() +
      " " +
      card.innerText.toLowerCase();

    if (searchText.includes(query)) {
      results.push({
        type: "job",
        title: card.dataset.title,
        role: "Freelance Project",
        desc: card.dataset.desc,
        skills: card.dataset.skills,
        budget: card.dataset.budget,
        deadline: card.dataset.deadline,
        client: card.dataset.client,
      });
    }
  });

  // Top 5 results only
  const topResults = results.slice(0, 5);

  if (topResults.length === 0) {
    searchStatus.innerHTML = `No results found for <b>"${query}"</b>. Try keywords like React, web development, editing, content writing...`;
    searchStatus.style.color = "#dc2626";
    return;
  }

  searchStatus.innerHTML = `Showing <b>${topResults.length}</b> top result(s) for <b>"${query}"</b>`;
  searchStatus.style.color = "#15803d";

  topResults.forEach((item) => {
    const card = document.createElement("div");
    card.className = `result-card ${item.type === "freelancer" ? "freelancer-result" : "job-result"}`;

    if (item.type === "freelancer") {
      card.innerHTML = `
        <h4>${item.title}</h4>
        <div class="result-role">${item.role}</div>
        <div class="result-desc">${item.desc}</div>
        <div class="result-tags"><strong>Skills:</strong> ${item.skills}</div>
        <button class="open-project-btn">View Freelancer</button>
      `;

      card.querySelector(".open-project-btn").addEventListener("click", () => {
        alert(
          `${item.title} is available for freelance work.\nSkills: ${item.skills}`,
        );
      });
    } else {
      card.innerHTML = `
        <h4>${item.title}</h4>
        <div class="result-role">${item.role}</div>
        <div class="result-desc">${item.desc}</div>
        <div class="result-tags"><strong>Skills:</strong> ${item.skills}</div>
        <button class="open-project-btn">Open Project</button>
      `;

      card.querySelector(".open-project-btn").addEventListener("click", () => {
        openProjectModal(item);
      });
    }

    searchResultsGrid.appendChild(card);
  });

  // auto scroll to results
  searchResultsGrid.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ==========================
// Reset Search
// ==========================
function resetSearch() {
  searchInput.value = "";
  searchStatus.textContent = "";
  searchResultsGrid.innerHTML = `
    <div class="result-card freelancer-result">
      <h4>Search Tips</h4>
      <div class="result-role">Try examples</div>
      <div class="result-desc">
        Search examples: <b>web development</b>, <b>react</b>, <b>video editing</b>, <b>content writing</b>, <b>graphic design</b>
      </div>
      <div class="result-tags"><strong>Tip:</strong> You’ll see top matching freelancers and projects here.</div>
    </div>
  `;
}

searchBtn.addEventListener("click", performSearch);

searchInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    performSearch();
  }
});

resetBtn.addEventListener("click", resetSearch);

window.addEventListener("load", resetSearch);

// ==========================
// Contact Form
// ==========================
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    formMessage.textContent = "Please fill all fields.";
    formMessage.style.color = "red";
    return;
  }

  formMessage.textContent = "Form submitted successfully!";
  formMessage.style.color = "#22c55e";
  contactForm.reset();
});

// ==========================
// Footer Scroll To Top
// ==========================
const scrollTopBtn = document.getElementById("scrollTopBtn");

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}
