// Gestion des produits CRUD
;(() => {
  let currentProductId = null
  let products = []

  // Charger et afficher les produits
  function loadProducts() {
    products = window.storage.getAll(window.storage.keys.PRODUCTS)
    renderProducts(products)
  }

  // Afficher les produits dans le tableau
  function renderProducts(productsToRender) {
    const tbody = document.getElementById("productsTableBody")
    tbody.innerHTML = ""

    productsToRender.forEach((product) => {
      const tr = document.createElement("tr")
      tr.innerHTML = `
        <td>${product.id}</td>
        <td>${product.name}</td>
        <td>${product.category}</td>
        <td>${product.price.toFixed(2)}€</td>
        <td>${product.stock}</td>
        <td>
          <button class="btn btn-sm btn-secondary edit-btn" data-id="${product.id}">Modifier</button>
          <button class="btn btn-sm btn-danger delete-btn" data-id="${product.id}">Supprimer</button>
        </td>
      `
      tbody.appendChild(tr)
    })

    // Ajouter les événements aux boutons
    document.querySelectorAll(".edit-btn").forEach((btn) => {
      btn.addEventListener("click", () => editProduct(Number.parseInt(btn.dataset.id)))
    })

    document.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", () => deleteProduct(Number.parseInt(btn.dataset.id)))
    })
  }

  // Ouvrir le modal pour ajouter
  function openAddModal() {
    currentProductId = null
    document.getElementById("modalTitle").textContent = window.i18n.t("products.add")
    document.getElementById("productForm").reset()
    document.getElementById("productModal").classList.add("active")
  }

  // Ouvrir le modal pour modifier
  function editProduct(id) {
    currentProductId = id
    const product = window.storage.getById(window.storage.keys.PRODUCTS, id)

    if (product) {
      document.getElementById("modalTitle").textContent = window.i18n.t("products.edit")
      document.getElementById("productName").value = product.name
      document.getElementById("productCategory").value = product.category
      document.getElementById("productPrice").value = product.price
      document.getElementById("productStock").value = product.stock
      document.getElementById("productModal").classList.add("active")
    }
  }

  // Sauvegarder le produit
  function saveProduct() {
    const name = document.getElementById("productName").value
    const category = document.getElementById("productCategory").value
    const price = Number.parseFloat(document.getElementById("productPrice").value)
    const stock = Number.parseInt(document.getElementById("productStock").value)

    const productData = { name, category, price, stock }

    if (currentProductId) {
      window.storage.update(window.storage.keys.PRODUCTS, currentProductId, productData)
    } else {
      window.storage.create(window.storage.keys.PRODUCTS, productData)
    }

    closeModal()
    loadProducts()
  }

  // Supprimer un produit
  function deleteProduct(id) {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce produit ?")) {
      window.storage.remove(window.storage.keys.PRODUCTS, id)
      loadProducts()
    }
  }

  // Fermer le modal
  function closeModal() {
    document.getElementById("productModal").classList.remove("active")
  }

  // Recherche
  function searchProducts(query) {
    const filtered = products.filter(
      (product) =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase()),
    )
    renderProducts(filtered)
  }

  // Initialisation
  document.addEventListener("DOMContentLoaded", () => {
    loadProducts()

    // Bouton ajouter
    document.getElementById("addProductBtn").addEventListener("click", openAddModal)

    // Boutons du modal
    document.getElementById("closeModal").addEventListener("click", closeModal)
    document.getElementById("cancelBtn").addEventListener("click", closeModal)
    document.getElementById("saveBtn").addEventListener("click", saveProduct)

    // Recherche
    document.getElementById("searchBox").addEventListener("input", (e) => {
      searchProducts(e.target.value)
    })

    // Fermer le modal en cliquant à l'extérieur
    document.getElementById("productModal").addEventListener("click", (e) => {
      if (e.target.id === "productModal") {
        closeModal()
      }
    })
  })
})()
