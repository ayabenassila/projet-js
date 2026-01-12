// Gestion de l'authentification
;(() => {
  const AUTH_KEY = "mymanager_auth"
  const ADMIN_USER = "admin"
  const ADMIN_PASS = "admin"

  // Vérifier si l'utilisateur est connecté
  function isAuthenticated() {
    const auth = localStorage.getItem(AUTH_KEY)
    return auth !== null
  }

  // Connexion
  function login(username, password) {
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      const authData = {
        username: username,
        timestamp: Date.now(),
      }
      localStorage.setItem(AUTH_KEY, JSON.stringify(authData))
      return true
    }
    return false
  }

  // Déconnexion
  function logout() {
    localStorage.removeItem(AUTH_KEY)
    window.location.href = "index.html"
  }

  // Protéger les pages
  function protectPage() {
    const currentPage = window.location.pathname
    const isLoginPage = currentPage.includes("index.html") || currentPage === "/"

    if (!isLoginPage && !isAuthenticated()) {
      window.location.href = "index.html"
    } else if (isLoginPage && isAuthenticated()) {
      window.location.href = "dashboard.html"
    }
  }

  // Initialisation sur la page de login
  if (window.location.pathname.includes("index.html") || window.location.pathname === "/") {
    const loginForm = document.getElementById("loginForm")
    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault()

        const username = document.getElementById("username").value
        const password = document.getElementById("password").value
        const errorMessage = document.getElementById("errorMessage")

        if (login(username, password)) {
          window.location.href = "dashboard.html"
        } else {
          errorMessage.textContent = window.i18n.t("login.error")
          errorMessage.style.display = "block"
        }
      })
    }
  } else {
    // Sur les autres pages, ajouter le bouton de déconnexion
    const logoutBtn = document.getElementById("logoutBtn")
    if (logoutBtn) {
      logoutBtn.addEventListener("click", logout)
    }

    // Toggle du menu mobile
    const menuToggle = document.getElementById("menuToggle")
    const sidebar = document.getElementById("sidebar")
    if (menuToggle && sidebar) {
      menuToggle.addEventListener("click", () => {
        sidebar.classList.toggle("active")
      })
    }
  }

  // Protéger la page au chargement
  protectPage()

  // Exposer globalement
  window.auth = {
    isAuthenticated,
    login,
    logout,
  }
})()
