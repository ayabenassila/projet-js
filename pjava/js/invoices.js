// Gestion des factures CRUD
;(() => {
  let currentInvoiceId = null
  let invoices = []
  let items = []

  function loadInvoices() {
    invoices = window.storage.getAll(window.storage.keys.INVOICES)
    renderInvoices(invoices)
  }

  function getStatusBadgeClass(status) {
    const classes = {
      pending: "badge-warning",
      paid: "badge-success",
      overdue: "badge-danger",
    }
    return classes[status] || "badge-info"
  }

  function getStatusText(status) {
    const texts = {
      pending: "En attente",
      paid: "Payée",
      overdue: "En retard",
    }
    return texts[status] || status
  }

  function renderInvoices(invoicesToRender) {
    const tbody = document.getElementById("invoicesTableBody")
    tbody.innerHTML = ""

    invoicesToRender.forEach((invoice) => {
      const tr = document.createElement("tr")
      tr.innerHTML = `
        <td>${invoice.id}</td>
        <td>${invoice.client}</td>
        <td>${invoice.date}</td>
        <td>${invoice.total.toFixed(2)}€</td>
        <td><span class="badge ${getStatusBadgeClass(invoice.status)}">${getStatusText(invoice.status)}</span></td>
        <td>
          <button class="btn btn-sm btn-secondary view-btn" data-id="${invoice.id}">Voir</button>
          <button class="btn btn-sm btn-secondary edit-btn" data-id="${invoice.id}">Modifier</button>
          <button class="btn btn-sm btn-danger delete-btn" data-id="${invoice.id}">Supprimer</button>
        </td>
      `
      tbody.appendChild(tr)
    })

    document.querySelectorAll(".view-btn").forEach((btn) => {
      btn.addEventListener("click", () => viewInvoice(Number.parseInt(btn.dataset.id)))
    })

    document.querySelectorAll(".edit-btn").forEach((btn) => {
      btn.addEventListener("click", () => editInvoice(Number.parseInt(btn.dataset.id)))
    })

    document.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", () => deleteInvoice(Number.parseInt(btn.dataset.id)))
    })
  }

  function renderItems() {
    const container = document.getElementById("itemsList")
    container.innerHTML = ""

    items.forEach((item, index) => {
      const itemDiv = document.createElement("div")
      itemDiv.className = "invoice-item"
      itemDiv.style.cssText =
        "display: flex; gap: 0.5rem; margin-bottom: 0.5rem; padding: 0.5rem; background: var(--bg-tertiary); border-radius: 6px;"

      itemDiv.innerHTML = `
        <input type="text" placeholder="Article" value="${item.name}" class="item-name" data-index="${index}" style="flex: 2; padding: 0.5rem; border: 1px solid var(--border); border-radius: 6px; background: var(--bg-primary); color: var(--text-primary);">
        <input type="number" placeholder="Qté" value="${item.quantity}" class="item-quantity" data-index="${index}" min="1" style="width: 80px; padding: 0.5rem; border: 1px solid var(--border); border-radius: 6px; background: var(--bg-primary); color: var(--text-primary);">
        <input type="number" placeholder="Prix" value="${item.price}" class="item-price" data-index="${index}" step="0.01" style="width: 100px; padding: 0.5rem; border: 1px solid var(--border); border-radius: 6px; background: var(--bg-primary); color: var(--text-primary);">
        <button type="button" class="btn btn-sm btn-danger remove-item" data-index="${index}">×</button>
      `
      container.appendChild(itemDiv)
    })

    // Événements pour la mise à jour
    document.querySelectorAll(".item-name, .item-quantity, .item-price").forEach((input) => {
      input.addEventListener("input", updateItemFromInput)
    })

    document.querySelectorAll(".remove-item").forEach((btn) => {
      btn.addEventListener("click", () => removeItem(Number.parseInt(btn.dataset.index)))
    })

    calculateTotal()
  }

  function updateItemFromInput(e) {
    const index = Number.parseInt(e.target.dataset.index)
    const field = e.target.classList.contains("item-name")
      ? "name"
      : e.target.classList.contains("item-quantity")
        ? "quantity"
        : "price"

    if (field === "name") {
      items[index].name = e.target.value
    } else {
      items[index][field] = Number.parseFloat(e.target.value) || 0
    }

    calculateTotal()
  }

  function addItem() {
    items.push({ name: "", quantity: 1, price: 0 })
    renderItems()
  }

  function removeItem(index) {
    items.splice(index, 1)
    renderItems()
  }

  function calculateTotal() {
    const total = items.reduce((sum, item) => sum + item.quantity * item.price, 0)
    document.getElementById("invoiceTotal").value = `${total.toFixed(2)}€`
    return total
  }

  function openAddModal() {
    currentInvoiceId = null
    items = []
    document.getElementById("modalTitle").textContent = "Créer une facture"
    document.getElementById("invoiceForm").reset()
    document.getElementById("invoiceDate").valueAsDate = new Date()
    renderItems()
    document.getElementById("invoiceModal").classList.add("active")
  }

  function viewInvoice(id) {
    const invoice = window.storage.getById(window.storage.keys.INVOICES, id)
    if (invoice) {
      const itemsList = invoice.items.map((item) => `${item.name} (${item.quantity} × ${item.price}€)`).join("\n")
      alert(
        `Facture #${id}\n\nClient: ${invoice.client}\nDate: ${invoice.date}\nStatut: ${getStatusText(invoice.status)}\n\nArticles:\n${itemsList}\n\nTotal: ${invoice.total.toFixed(2)}€`,
      )
    }
  }

  function editInvoice(id) {
    currentInvoiceId = id
    const invoice = window.storage.getById(window.storage.keys.INVOICES, id)

    if (invoice) {
      document.getElementById("modalTitle").textContent = "Modifier la facture"
      document.getElementById("invoiceClient").value = invoice.client
      document.getElementById("invoiceDate").value = invoice.date
      document.getElementById("invoiceStatus").value = invoice.status
      items = [...invoice.items]
      renderItems()
      document.getElementById("invoiceModal").classList.add("active")
    }
  }

  function saveInvoice() {
    const client = document.getElementById("invoiceClient").value
    const date = document.getElementById("invoiceDate").value
    const status = document.getElementById("invoiceStatus").value
    const total = calculateTotal()

    if (items.length === 0) {
      alert("Veuillez ajouter au moins un article")
      return
    }

    const invoiceData = {
      client,
      date,
      status,
      total,
      items: items.filter((item) => item.name.trim() !== ""),
    }

    if (currentInvoiceId) {
      window.storage.update(window.storage.keys.INVOICES, currentInvoiceId, invoiceData)
    } else {
      window.storage.create(window.storage.keys.INVOICES, invoiceData)
    }

    closeModal()
    loadInvoices()
  }

  function deleteInvoice(id) {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette facture ?")) {
      window.storage.remove(window.storage.keys.INVOICES, id)
      loadInvoices()
    }
  }

  function closeModal() {
    document.getElementById("invoiceModal").classList.remove("active")
  }

  function searchInvoices(query) {
    const filtered = invoices.filter((invoice) => invoice.client.toLowerCase().includes(query.toLowerCase()))
    renderInvoices(filtered)
  }

  document.addEventListener("DOMContentLoaded", () => {
    loadInvoices()

    document.getElementById("addInvoiceBtn").addEventListener("click", openAddModal)
    document.getElementById("addItemBtn").addEventListener("click", addItem)
    document.getElementById("closeModal").addEventListener("click", closeModal)
    document.getElementById("cancelBtn").addEventListener("click", closeModal)
    document.getElementById("saveBtn").addEventListener("click", saveInvoice)

    document.getElementById("searchBox").addEventListener("input", (e) => {
      searchInvoices(e.target.value)
    })

    document.getElementById("invoiceModal").addEventListener("click", (e) => {
      if (e.target.id === "invoiceModal") {
        closeModal()
      }
    })
  })
})()
