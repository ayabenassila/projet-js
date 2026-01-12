// Gestion des clients CRUD
;(() => {
  let currentClientId = null
  let clients = []

  function loadClients() {
    clients = window.storage.getAll(window.storage.keys.CLIENTS)
    renderClients(clients)
  }

  function renderClients(clientsToRender) {
    const tbody = document.getElementById("clientsTableBody")
    tbody.innerHTML = ""

    clientsToRender.forEach((client) => {
      const tr = document.createElement("tr")
      tr.innerHTML = `
        <td>${client.id}</td>
        <td>${client.name}</td>
        <td>${client.email}</td>
        <td>${client.phone}</td>
        <td>${client.address}</td>
        <td>
          <button class="btn btn-sm btn-secondary edit-btn" data-id="${client.id}">Modifier</button>
          <button class="btn btn-sm btn-danger delete-btn" data-id="${client.id}">Supprimer</button>
        </td>
      `
      tbody.appendChild(tr)
    })

    document.querySelectorAll(".edit-btn").forEach((btn) => {
      btn.addEventListener("click", () => editClient(Number.parseInt(btn.dataset.id)))
    })

    document.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", () => deleteClient(Number.parseInt(btn.dataset.id)))
    })
  }

  function openAddModal() {
    currentClientId = null
    document.getElementById("modalTitle").textContent = "Ajouter un client"
    document.getElementById("clientForm").reset()
    document.getElementById("clientModal").classList.add("active")
  }

  function editClient(id) {
    currentClientId = id
    const client = window.storage.getById(window.storage.keys.CLIENTS, id)

    if (client) {
      document.getElementById("modalTitle").textContent = "Modifier le client"
      document.getElementById("clientName").value = client.name
      document.getElementById("clientEmail").value = client.email
      document.getElementById("clientPhone").value = client.phone
      document.getElementById("clientAddress").value = client.address
      document.getElementById("clientModal").classList.add("active")
    }
  }

  function saveClient() {
    const name = document.getElementById("clientName").value
    const email = document.getElementById("clientEmail").value
    const phone = document.getElementById("clientPhone").value
    const address = document.getElementById("clientAddress").value

    const clientData = { name, email, phone, address }

    if (currentClientId) {
      window.storage.update(window.storage.keys.CLIENTS, currentClientId, clientData)
    } else {
      window.storage.create(window.storage.keys.CLIENTS, clientData)
    }

    closeModal()
    loadClients()
  }

  function deleteClient(id) {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce client ?")) {
      window.storage.remove(window.storage.keys.CLIENTS, id)
      loadClients()
    }
  }

  function closeModal() {
    document.getElementById("clientModal").classList.remove("active")
  }

  function searchClients(query) {
    const filtered = clients.filter(
      (client) =>
        client.name.toLowerCase().includes(query.toLowerCase()) ||
        client.email.toLowerCase().includes(query.toLowerCase()) ||
        client.phone.includes(query),
    )
    renderClients(filtered)
  }

  document.addEventListener("DOMContentLoaded", () => {
    loadClients()

    document.getElementById("addClientBtn").addEventListener("click", openAddModal)
    document.getElementById("closeModal").addEventListener("click", closeModal)
    document.getElementById("cancelBtn").addEventListener("click", closeModal)
    document.getElementById("saveBtn").addEventListener("click", saveClient)

    document.getElementById("searchBox").addEventListener("input", (e) => {
      searchClients(e.target.value)
    })

    document.getElementById("clientModal").addEventListener("click", (e) => {
      if (e.target.id === "clientModal") {
        closeModal()
      }
    })
  })
})()
