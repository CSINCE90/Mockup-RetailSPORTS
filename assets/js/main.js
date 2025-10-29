(() => {
  // Chiave unica per salvare i dati demo dell'utente nello storage del browser.
  const STORAGE_KEY_USER = "retailSportsUser";

  document.addEventListener("DOMContentLoaded", () => {
    ensureDemoUser();
    highlightActiveNav();
    initRegisterForm();
    initLoginForm();
    initUserDashboard();
  });

  // Evidenzia nel menu la voce relativa alla pagina corrente.
  function highlightActiveNav() {
    const nav = document.querySelector(".main-nav");
    if (!nav) {
      return;
    }

    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    const links = nav.querySelectorAll("a[href]");

    links.forEach((link) => {
      const href = link.getAttribute("href") || "";
      const targetPath = href.split("#")[0];
      const isActive = targetPath === currentPath;
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  // Gestisce la registrazione demo salvando nome, email e password in localStorage.
  function initRegisterForm() {
    const form = document.querySelector("[data-register-form]");
    if (!form) {
      return;
    }

    const feedback = form.querySelector("[data-form-feedback]");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = form.elements.name?.value.trim();
      const email = form.elements.email?.value.trim().toLowerCase();
      const password = form.elements.password?.value.trim();
      const confirm = form.elements.confirm_password?.value.trim();

      const errors = [];

      if (!name) {
        errors.push("Inserisci il tuo nome.");
      }
      if (!email || !isValidEmail(email)) {
        errors.push("Fornisci un indirizzo email valido.");
      }
      if (!password || password.length < 6) {
        errors.push("La password deve contenere almeno 6 caratteri.");
      }
      if (password !== confirm) {
        errors.push("Le password non coincidono.");
      }

      if (errors.length > 0) {
        showFeedback(feedback, errors.join(" "), "error");
        return;
      }

      const newUser = {
        name,
        email,
        password,
        createdAt: new Date().toISOString(),
      };

      saveUser(newUser);
      showFeedback(
        feedback,
        "Registrazione completata! Reindirizzamento all'area utente…",
        "success"
      );

      setTimeout(() => {
        window.location.href = "utente.html";
      }, 700);
    });
  }

  // Autentica l'utente demo confrontando email e password salvate.
  function initLoginForm() {
    const form = document.querySelector("[data-login-form]");
    if (!form) {
      return;
    }

    const feedback = form.querySelector("[data-form-feedback]");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const email = form.elements.email?.value.trim().toLowerCase();
      const password = form.elements.password?.value.trim();

      const errors = [];
      if (!email || !isValidEmail(email)) {
        errors.push("Inserisci un indirizzo email valido.");
      }
      if (!password) {
        errors.push("Inserisci la password.");
      }

      if (errors.length > 0) {
        showFeedback(feedback, errors.join(" "), "error");
        return;
      }

      const storedUser = loadUser();

      if (
        !storedUser ||
        storedUser.email?.toLowerCase() !== email ||
        storedUser.password !== password
      ) {
        showFeedback(
          feedback,
          "Credenziali non valide. Controlla email e password e riprova.",
          "error"
        );
        return;
      }

      storedUser.lastLogin = new Date().toISOString();
      saveUser(storedUser);

      showFeedback(
        feedback,
        "Accesso eseguito! Reindirizzamento all'area utente…",
        "success"
      );

      setTimeout(() => {
        window.location.href = "utente.html";
      }, 600);
    });
  }

  // Mostra i dati base dell'utente (nome, email, timestamps) nell'area riservata.
  function initUserDashboard() {
    const dashboard = document.querySelector("[data-user-dashboard]");
    if (!dashboard) {
      return;
    }

    const user = loadUser();
    if (!user) {
      return;
    }

    const nameTarget = dashboard.querySelector("[data-user-name]");
    const emailTarget = dashboard.querySelector("[data-user-email]");
    const createdTarget = dashboard.querySelector("[data-user-created]");
    const lastLoginTarget = dashboard.querySelector("[data-user-last-login]");
    const avatarTarget = dashboard.querySelector("[data-user-avatar]");

    if (nameTarget) {
      nameTarget.textContent = user.name || "Utente RetailSPORTS";
    }

    if (emailTarget) {
      emailTarget.textContent = user.email;
    }

    if (createdTarget && user.createdAt) {
      createdTarget.textContent = formatDate(user.createdAt);
    }

    if (lastLoginTarget && user.lastLogin) {
      lastLoginTarget.textContent = formatDate(user.lastLogin);
    }

    if (avatarTarget) {
      avatarTarget.textContent = getInitials(user.name);
    }
  }

  function showFeedback(node, message, status) {
    if (!node) {
      return;
    }
    node.textContent = message;
    node.dataset.status = status;
    node.hidden = false;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function loadUser() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY_USER);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      console.warn("Impossibile leggere l'utente demo dallo storage.", error);
      return null;
    }
  }

  function saveUser(user) {
    try {
      window.localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    } catch (error) {
      console.warn("Impossibile salvare l'utente demo nello storage.", error);
    }
  }

  function ensureDemoUser() {
    const stored = loadUser();
    if (stored) {
      return;
    }
    const demoUser = {
      name: "Francesco Chifari",
      email: "f.chifari@mail.com",
      password: "Pass123",
      createdAt: new Date().toISOString(),
    };
    saveUser(demoUser);
  }

  function formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.valueOf())) {
      return "-";
    }
    return date.toLocaleString("it-IT", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function getInitials(name) {
    if (!name) {
      return "RS";
    }
    const parts = name.trim().split(/\s+/);
    const initials = parts
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join("");
    return initials || "RS";
  }
})();
