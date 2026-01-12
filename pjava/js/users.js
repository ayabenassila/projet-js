// Gestion des utilisateurs CRUD
;(() => {
  let currentUserId = null
  let users = []

  function loadUsers() {
    users = window.storage.getAll(window.storage.keys.USERS)
    renderUsers(users)
  }

  function getRoleBadgeClass(role) {
    const classes = {
      admin: "badge-danger",
      manager: "badge-warning",
      user: "badge-info",
    }
    return classes[role] || "badge-info"
  }

  function getRoleText(role) {
    const texts = {
      admin: "Admin",
      manager: "Manager",
      user: "Utilisateur",
    }
    return texts[role] || role
  }

  function renderUsers(usersToRender) {
    const tbody = document.getElementById("usersTableBody")
    tbody.innerHTML = ""

    usersToRender.forEach((user) => {
      const tr = document.createElement("tr")
      tr.innerHTML = `
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td><span class="badge ${getRoleBadgeClass(user.role)}">${getRoleText(user.role)}</span></td>
        <td><span class="badge ${user.status === "active" ? "badge-success" : "badge-secondary"}">${user.status === "active" ? "Actif" : "Inactif"}</span></td>
        <td>
          <button class="btn btn-sm btn-secondary edit-btn" data-id="${user.id}">Modifier</button>
          <button class="btn btn-sm btn-danger delete-btn" data-id="${user.id}">Supprimer</button>
        </td>
      `
      tbody.appendChild(tr)
    })

    document.querySelectorAll(".edit-btn").forEach((btn) => {
      btn.addEventListener("click", () => editUser(Number.parseInt(btn.dataset.id)))
    })

    document.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", () => deleteUser(Number.parseInt(btn.dataset.id)))
    })
  }

  function openAddModal() {
    currentUserId = null
    document.getElementById("modalTitle").textContent = "Ajouter un utilisateur"
    document.getElementById("userForm").reset()
    document.getElementById("userModal").classList.add("active")
  }

  function editUser(id) {
    currentUserId = id
    const user = window.storage.getById(window.storage.keys.USERS, id)

    if (user) {
      document.getElementById("modalTitle").textContent = "Modifier l'utilisateur"
      document.getElementById("userName").value = user.name
      document.getElementById("userEmail").value = user.email
      document.getElementById("userRole").value = user.role
      document.getElementById("userStatus").value = user.status
      document.getElementById("userModal").classList.add("active")
    }
  }

  function saveUser() {
    const name = document.getElementById("userName").value
    const email = document.getElementById("userEmail").value
    const role = document.getElementById("userRole").value
    const status = document.getElementById("userStatus").value

    const userData = { name, email, role, status }

    if (currentUserId) {
      window.storage.update(window.storage.keys.USERS, currentUserId, userData)
    } else {
      window.storage.create(window.storage.keys.USERS, userData)
    }

    closeModal()
    loadUsers()
  }

  function deleteUser(id) {
    if (confirm("Êtes-vous sûr de vouloir supprimer cet utilisateur ?")) {
      window.storage.remove(window.storage.keys.USERS, id)
      loadUsers()
    }
  }

  function closeModal() {
    document.getElementById("userModal").classList.remove("active")
  }

  function searchUsers(query) {
    const filtered = users.filter(
      (user) =>
        user.name.toLowerCase().includes(query.toLowerCase()) || user.email.toLowerCase().includes(query.toLowerCase()),
    )
    renderUsers(filtered)
  }

  document.addEventListener("DOMContentLoaded", () => {
    loadUsers()

    document.getElementById("addUserBtn").addEventListener("click", openAddModal)
    document.getElementById("closeModal").addEventListener("click", closeModal)
    document.getElementById("cancelBtn").addEventListener("click", closeModal)
    document.getElementById("saveBtn").addEventListener("click", saveUser)

    document.getElementById("searchBox").addEventListener("input", (e) => {
      searchUsers(e.target.value)
    })

    document.getElementById("userModal").addEventListener("click", (e) => {
      if (e.target.id === "userModal") {
        closeModal()
      }
    })
  })
})()
