// Gestion du localStorage pour les données
;(() => {
  const STORAGE_KEYS = {
    PRODUCTS: "mymanager_products",
    ORDERS: "mymanager_orders",
    USERS: "mymanager_users",
    CLIENTS: "mymanager_clients",
    INVOICES: "mymanager_invoices",
  }

  // Initialiser les données par défaut
  function initializeData() {
    // Produits
    if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
      const products = [
        { id: 1, name: "Laptop Pro", category: "Électronique", price: 1299.99, stock: 45 },
        { id: 2, name: "Smartphone X", category: "Électronique", price: 899.99, stock: 120 },
        { id: 3, name: "Casque Audio", category: "Accessoires", price: 199.99, stock: 78 },
        { id: 4, name: "Clavier Mécanique", category: "Accessoires", price: 149.99, stock: 34 },
        { id: 5, name: "Souris Gaming", category: "Accessoires", price: 79.99, stock: 156 },
      ]
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products))
    }

    // Commandes
    if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
      const orders = [
        {
          id: 1,
          client: "Jean Dupont",
          product: "Laptop Pro",
          quantity: 2,
          total: 2599.98,
          status: "delivered",
          date: "2025-12-15",
        },
        {
          id: 2,
          client: "Marie Martin",
          product: "Smartphone X",
          quantity: 1,
          total: 899.99,
          status: "pending",
          date: "2025-12-28",
        },
        {
          id: 3,
          client: "Pierre Bernard",
          product: "Casque Audio",
          quantity: 3,
          total: 599.97,
          status: "processing",
          date: "2025-12-30",
        },
      ]
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders))
    }

    // Utilisateurs
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      const users = [
        { id: 1, name: "Admin Principal", email: "admin@mymanager.com", role: "admin", status: "active" },
        { id: 2, name: "Sophie Leblanc", email: "sophie@mymanager.com", role: "manager", status: "active" },
        { id: 3, name: "Thomas Dubois", email: "thomas@mymanager.com", role: "user", status: "active" },
      ]
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users))
    }

    // Clients
    if (!localStorage.getItem(STORAGE_KEYS.CLIENTS)) {
      const clients = [
        {
          id: 1,
          name: "Jean Dupont",
          email: "jean.dupont@email.com",
          phone: "0612345678",
          address: "123 Rue de Paris, 75001 Paris",
        },
        {
          id: 2,
          name: "Marie Martin",
          email: "marie.martin@email.com",
          phone: "0623456789",
          address: "456 Avenue Victor Hugo, 69000 Lyon",
        },
        {
          id: 3,
          name: "Pierre Bernard",
          email: "pierre.bernard@email.com",
          phone: "0634567890",
          address: "789 Boulevard de la Mer, 13000 Marseille",
        },
      ]
      localStorage.setItem(STORAGE_KEYS.CLIENTS, JSON.stringify(clients))
    }

    // Factures
    if (!localStorage.getItem(STORAGE_KEYS.INVOICES)) {
      const invoices = [
        {
          id: 1,
          client: "Jean Dupont",
          date: "2025-12-15",
          total: 2599.98,
          status: "paid",
          items: [{ name: "Laptop Pro", quantity: 2, price: 1299.99 }],
        },
        {
          id: 2,
          client: "Marie Martin",
          date: "2025-12-28",
          total: 899.99,
          status: "pending",
          items: [{ name: "Smartphone X", quantity: 1, price: 899.99 }],
        },
      ]
      localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(invoices))
    }
  }

  // CRUD générique
  function getAll(key) {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : []
  }

  function getById(key, id) {
    const items = getAll(key)
    return items.find((item) => item.id === id)
  }

  function create(key, item) {
    const items = getAll(key)
    const newId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1
    const newItem = { ...item, id: newId }
    items.push(newItem)
    localStorage.setItem(key, JSON.stringify(items))
    return newItem
  }

  function update(key, id, updatedItem) {
    const items = getAll(key)
    const index = items.findIndex((item) => item.id === id)
    if (index !== -1) {
      items[index] = { ...items[index], ...updatedItem }
      localStorage.setItem(key, JSON.stringify(items))
      return items[index]
    }
    return null
  }

  function remove(key, id) {
    const items = getAll(key)
    const filtered = items.filter((item) => item.id !== id)
    localStorage.setItem(key, JSON.stringify(filtered))
    return filtered.length < items.length
  }

  // Initialiser au chargement
  initializeData()

  // Exposer globalement
  window.storage = {
    keys: STORAGE_KEYS,
    getAll,
    getById,
    create,
    update,
    remove,
  }
})()
