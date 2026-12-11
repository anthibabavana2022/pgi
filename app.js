const app = document.querySelector("#app");
let selectedRole = "client";

const roleNames = {
  client: "Client",
  advocate: "Advocate",
  admin: "Admin",
};

function roleScreen() {
  app.innerHTML = `
    <section class="auth-shell">
      <div class="auth-panel">
        <div class="accent-rule"></div>
        <h1>Choose your role</h1>
        <p class="subtitle">Select how you want to continue</p>
        <div class="role-grid">
          ${roleCard("C", "Client", "Track cases and court hearings", "client")}
          ${roleCard("A", "Advocate", "Manage cases and client documents", "advocate")}
          ${roleCard("M", "Admin", "Manage users and case records", "admin")}
        </div>
      </div>
    </section>
  `;

  document.querySelectorAll("[data-role]").forEach((card) => {
    card.addEventListener("click", () => {
      selectedRole = card.dataset.role;
      loginScreen();
    });
  });
}

function roleCard(initial, title, description, role) {
  return `
    <button class="role-card" data-role="${role}" type="button">
      <span class="role-icon">${initial}</span>
      <span class="role-copy">
        <strong>${title}</strong>
        <span>${description}</span>
      </span>
      <span class="chevron">›</span>
    </button>
  `;
}

function loginScreen() {
  app.innerHTML = `
    <section class="auth-shell">
      <div class="login-card">
        <button class="back-button" id="back" type="button">← Back</button>
        <h1>Welcome back</h1>
        <p class="subtitle">Signing in as ${roleNames[selectedRole]}</p>
        <form id="login-form">
          <label class="field">
            Email address
            <input id="email" type="email" autocomplete="email" placeholder="name@example.com" required />
          </label>
          <label class="field">
            Password
            <input id="password" type="password" autocomplete="current-password" placeholder="At least 6 characters" minlength="6" required />
          </label>
          <p class="error-message" id="error"></p>
          <div class="login-actions">
            <button class="primary-button" type="submit">Sign in</button>
            ${selectedRole === "admin" ? "" : '<button class="secondary-button" id="create-account" type="button">Create account</button>'}
          </div>
        </form>
      </div>
    </section>
  `;

  document.querySelector("#back").addEventListener("click", roleScreen);
  const form = document.querySelector("#login-form");
  form.onsubmit = (event) => {
    event.preventDefault();
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value;
    if (!email.includes("@") || password.length < 6) {
      document.querySelector("#error").textContent = "Enter a valid email and a password of at least 6 characters.";
      return;
    }
    history.pushState({}, "", "/home");
    dashboardScreen();
  };
  document.querySelector("#create-account")?.addEventListener("click", registerScreen);
}

function registerScreen() {
  app.innerHTML = `
    <section class="auth-shell">
      <div class="login-card">
        <button class="back-button" id="back" type="button">← Back</button>
        <h1>Create ${roleNames[selectedRole].toLowerCase()} account</h1>
        <p class="subtitle">Enter your account details</p>
        <form id="register-form">
          <label class="field">Full name<input type="text" id="full-name" required /></label>
          <label class="field">Email address<input type="email" id="email" required /></label>
          ${selectedRole === "advocate" ? '<label class="field">Enrolment number<input type="text" id="enrolment" required /></label>' : ""}
          <label class="field">Password<input type="password" id="password" minlength="6" required /></label>
          <p class="error-message" id="error"></p>
          <div class="login-actions"><button class="primary-button" type="submit">Register</button></div>
        </form>
      </div>
    </section>
  `;
  document.querySelector("#back").addEventListener("click", loginScreen);
  document.querySelector("#register-form").addEventListener("submit", (event) => {
    event.preventDefault();
    history.pushState({}, "", "/home");
    dashboardScreen();
  });
}

function dashboardScreen() {
  const navItems = [
    { label: "Home", path: "/home" },
    { label: "Cases", path: "/cases" },
    { label: "Hearings", path: "/hearings" },
    { label: "Documents", path: "/documents" },
    { label: "Profile", path: "/profile" },
  ];
  const route = window.location.pathname === "/" ? "/home" : window.location.pathname;
  const activePath = route === "/" ? "/home" : route;

  app.innerHTML = `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="brand">Digital Case<br />Management</div>
        <nav class="nav" aria-label="Main navigation">
          ${navItems.map((item) => `<a class="nav-link ${item.path === activePath ? "active" : ""}" href="${item.path}" data-route="${item.path}">${item.label}</a>`).join("")}
          <button id="logout" type="button">Logout</button>
        </nav>
      </aside>
      <main class="main">
        ${pageContent(activePath)}
      </main>
    </div>
  `;

  document.querySelector("#logout").addEventListener("click", () => {
    history.pushState({}, "", "/login");
    loginScreen();
  });
  document.querySelectorAll("[data-route]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      history.pushState({}, "", link.dataset.route);
      dashboardScreen();
    });
  });
  document.querySelector("#profile-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector("#profile-success").textContent = "Profile changes saved.";
  });
}

function pageContent(route) {
  if (route === "/cases") {
    return `
      <header class="topbar"><h1>Cases</h1></header>
      <section class="section-card">
        <h2>My cases</h2>
        <div class="case-list">
          ${caseCard("State v. Sharma", "Criminal · High Court", "In progress")}
          ${caseCard("Mehta vs. National Authority", "Civil · District Court", "Active")}
          ${caseCard("Patel Family Trust", "Property · Sessions Court", "Pending")}
        </div>
      </section>
    `;
  }
  if (route === "/hearings") {
    return `
      <header class="topbar"><h1>Hearings</h1></header>
      <section class="section-card">
        <h2>Upcoming hearings</h2>
        <div class="data-list">
          ${hearingCard("State v. Sharma", "17 Dec 2026 · 10:30 AM", "Courtroom 4")}
          ${hearingCard("Mehta vs. National Authority", "21 Dec 2026 · 2:00 PM", "Courtroom 7")}
          ${hearingCard("Patel Family Trust", "5 Jan 2027 · 11:15 AM", "Courtroom 2")}
        </div>
      </section>
    `;
  }
  if (route === "/documents") {
    return `
      <header class="topbar"><h1>Documents</h1></header>
      <section class="section-card">
        <h2>Case documents</h2>
        <div class="data-list">
          ${documentCard("Petition.pdf", "State v. Sharma · 2.4 MB")}
          ${documentCard("Evidence schedule.docx", "Mehta vs. National Authority · 840 KB")}
          ${documentCard("Trust deed.pdf", "Patel Family Trust · 1.1 MB")}
        </div>
      </section>
    `;
  }
  if (route === "/profile") {
    return `
      <header class="topbar"><h1>Profile</h1></header>
      <section class="section-card profile-card">
        <h2>Account details</h2>
        <form id="profile-form">
          <label class="field">Full name<input type="text" value="Aarav Sharma" /></label>
          <label class="field">Email address<input type="email" value="aarav@example.com" /></label>
          <label class="field">Phone number<input type="tel" value="+91 98765 43210" /></label>
          <button class="primary-button profile-save" type="submit">Save changes</button>
          <p class="success-message" id="profile-success"></p>
        </form>
      </section>
    `;
  }
  return `
    <header class="topbar"><div><h1>${roleNames[selectedRole]} Dashboard</h1></div></header>
    <div class="content-grid">
      <article class="stat-card"><span>Active cases</span><strong>12</strong></article>
      <article class="stat-card"><span>Upcoming hearings</span><strong>4</strong></article>
      <article class="stat-card"><span>Closed cases</span><strong>28</strong></article>
    </div>
    <section class="section-card">
      <h2>Recent cases</h2>
      <div class="case-list">
        ${caseCard("State v. Sharma", "Criminal · High Court", "In progress")}
        ${caseCard("Mehta vs. National Authority", "Civil · District Court", "Active")}
        ${caseCard("Patel Family Trust", "Property · Sessions Court", "Pending")}
      </div>
    </section>
  `;
}

function hearingCard(title, date, courtroom) {
  return `<article class="data-card"><div><strong>${title}</strong><span>${courtroom}</span></div><span class="status">${date}</span></article>`;
}

function documentCard(title, details) {
  return `<article class="data-card"><div><strong>${title}</strong><span>${details}</span></div><button class="secondary-button small-button" type="button">Open</button></article>`;
}

function caseCard(title, details, status) {
  return `
    <article class="case-card">
      <div><strong>${title}</strong><br /><span style="color: var(--secondary); font-size: 14px;">${details}</span></div>
      <span class="status">${status}</span>
    </article>
  `;
}

window.addEventListener("popstate", dashboardScreen);

const currentPath = window.location.pathname;
if (["/home", "/cases", "/hearings", "/documents", "/profile"].includes(currentPath)) {
  selectedRole = "client";
  dashboardScreen();
} else if (currentPath === "/login") {
  loginScreen();
} else {
  roleScreen();
}
