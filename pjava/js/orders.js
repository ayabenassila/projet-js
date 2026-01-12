// Gestion des commandes CRUD
;(() => {
  let currentOrderId = null
  let orders = []

  // Charger et afficher les commandes
  function loadOrders() {
    orders = window.storage.getAll(window.storage.keys.ORDERS)
    renderOrders(orders)
  }

  // Obtenir la classe CSS pour le badge de statut
  function getStatusBadgeClass(status) {
    const classes = {
      pending: "badge-warning",
      processing: "badge-info",
      delivered: "badge-success",
      cancelled: "badge-danger",
    }
    return classes[status] || "badge-info"
  }

  // Obtenir le texte traduit du statut
  function getStatusText(status) {
    const texts = {
      pending: "En attente",
      processing: "En cours",
      delivered: "Livrée",
      cancelled: "Annulée",
    }
    return texts[status] || status
  }

  // Afficher les commandes dans le tableau
  function renderOrders(ordersToRender) {
    const tbody = document.getElementById("ordersTableBody")
    tbody.innerHTML = ""

    ordersToRender.forEach((order) => {
      const tr = document.createElement("tr")
      tr.innerHTML = `
        <td>${order.id}</td>
        <td>${order.client}</td>
        <td>${order.product}</td>
        <td>${order.quantity}</td>
        <td>${order.total.toFixed(2)}€</td>
        <td><span class="badge ${getStatusBadgeClass(order.status)}">${getStatusText(order.status)}</span></td>
        <td>${order.date}</td>
        <td>
          <button class="btn btn-sm btn-secondary edit-btn" data-id="${order.id}">Modifier</button>
          <button class="btn btn-sm btn-danger delete-btn" data-id="${order.id}">Supprimer</button>
        </td>
      `
      tbody.appendChild(tr)
    })

    // Ajouter les événements
    document.querySelectorAll(".edit-btn").forEach((btn) => {
      btn.addEventListener("click", () => editOrder(Number.parseInt(btn.dataset.id)))
    })

    document.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", () => deleteOrder(Number.parseInt(btn.dataset.id)))
    })
  }

  // Ouvrir le modal pour ajouter
  function openAddModal() {
    currentOrderId = null
    document.getElementById("modalTitle").textContent = "Ajouter une commande"
    document.getElementById("orderForm").reset()
    document.getElementById("orderDate").valueAsDate = new Date()
    document.getElementById("orderModal").classList.add("active")
  }

  // Ouvrir le modal pour modifier
  function editOrder(id) {
    currentOrderId = id
    const order = window.storage.getById(window.storage.keys.ORDERS, id)

    if (order) {
      document.getElementById("modalTitle").textContent = "Modifier la commande"
      document.getElementById("orderClient").value = order.client
      document.getElementById("orderProduct").value = order.product
      document.getElementById("orderQuantity").value = order.quantity
      document.getElementById("orderTotal").value = order.total
      document.getElementById("orderStatus").value = order.status
      document.getElementById("orderDate").value = order.date
      document.getElementById("orderModal").classList.add("active")
    }
  }

  // Sauvegarder la commande
  function saveOrder() {
    const client = document.getElementById("orderClient").value
    const product = document.getElementById("orderProduct").value
    const quantity = Number.parseInt(document.getElementById("orderQuantity").value)
    const total = Number.parseFloat(document.getElementById("orderTotal").value)
    const status = document.getElementById("orderStatus").value
    const date = document.getElementById("orderDate").value

    const orderData = { client, product, quantity, total, status, date }

    if (currentOrderId) {
      window.storage.update(window.storage.keys.ORDERS, currentOrderId, orderData)
    } else {
      window.storage.create(window.storage.keys.ORDERS, orderData)
    }

    closeModal()
    loadOrders()
  }

  // Supprimer une commande
  function deleteOrder(id) {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette commande ?")) {
      window.storage.remove(window.storage.keys.ORDERS, id)
      loadOrders()
    }
  }

  // Fermer le modal
  function closeModal() {
    document.getElementById("orderModal").classList.remove("active")
  }

  // Recherche
  function searchOrders(query) {
    const filtered = orders.filter(
      (order) =>
        order.client.toLowerCase().includes(query.toLowerCase()) ||
        order.product.toLowerCase().includes(query.toLowerCase()),
    )
    renderOrders(filtered)
  }

  // Initialisation
  document.addEventListener("DOMContentLoaded", () => {
    loadOrders()

    document.getElementById("addOrderBtn").addEventListener("click", openAddModal)
    document.getElementById("closeModal").addEventListener("click", closeModal)
    document.getElementById("cancelBtn").addEventListener("click", closeModal)
    document.getElementById("saveBtn").addEventListener("click", saveOrder)

    document.getElementById("searchBox").addEventListener("input", (e) => {
      searchOrders(e.target.value)
    })

    document.getElementById("orderModal").addEventListener("click", (e) => {
      if (e.target.id === "orderModal") {
        closeModal()
      }
    })
  })
})()
