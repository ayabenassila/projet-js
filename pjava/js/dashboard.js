
// Logique du tableau de bord
;(() => {
  // Mettre à jour les statistiques
  function updateStats() {
    const products = window.storage.getAll(window.storage.keys.PRODUCTS)
    const orders = window.storage.getAll(window.storage.keys.ORDERS)
    const clients = window.storage.getAll(window.storage.keys.CLIENTS)

    document.getElementById("totalProducts").textContent = products.length
    document.getElementById("totalOrders").textContent = orders.length
    document.getElementById("totalClients").textContent = clients.length

    const revenue = orders.reduce((sum, order) => sum + order.total, 0)
    document.getElementById("totalRevenue").textContent = revenue.toFixed(2) + "€"
  }

  // Créer les graphiques
  function initCharts() {
    // Graphique des ventes
    const salesCtx = document.getElementById("salesChart").getContext("2d")
    new Chart(salesCtx, {
      type: "line",
      data: {
        labels: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin"],
        datasets: [
          {
            label: "Ventes",
            data: [12000, 19000, 15000, 25000, 22000, 30000],
            borderColor: "#3b82f6",
            backgroundColor: "rgba(59, 130, 246, 0.1)",
            tension: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: { legend: { display: true } },
      },
    })

    // Graphique des catégories
    const categoriesCtx = document.getElementById("categoriesChart").getContext("2d")
    new Chart(categoriesCtx, {
      type: "bar",
      data: {
        labels: ["Électronique", "Accessoires", "Vêtements", "Livres"],
        datasets: [
          {
            label: "Produits",
            data: [45, 32, 28, 19],
            backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
      },
    })

    // Graphique du statut
    const statusCtx = document.getElementById("statusChart").getContext("2d")
    new Chart(statusCtx, {
      type: "pie",
      data: {
        labels: ["Livrées", "En cours", "En attente"],
        datasets: [
          {
            data: [60, 25, 15],
            backgroundColor: ["#10b981", "#3b82f6", "#f59e0b"],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
      },
    })

    // Graphique des revenus
    const revenueCtx = document.getElementById("revenueChart").getContext("2d")
    new Chart(revenueCtx, {
      type: "doughnut",
      data: {
        labels: ["En ligne", "Magasin", "Partenaires"],
        datasets: [
          {
            data: [55, 30, 15],
            backgroundColor: ["#3b82f6", "#10b981", "#f59e0b"],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
      },
    })

    // Graphique de performance
    const performanceCtx = document.getElementById("performanceChart").getContext("2d")
    new Chart(performanceCtx, {
      type: "radar",
      data: {
        labels: ["Ventes", "Marketing", "Support", "Qualité", "Innovation"],
        datasets: [
          {
            label: "Performance",
            data: [85, 75, 90, 80, 70],
            backgroundColor: "rgba(59, 130, 246, 0.2)",
            borderColor: "#3b82f6",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
      },
    })

    // Graphique des régions
    const regionsCtx = document.getElementById("regionsChart").getContext("2d")
    new Chart(regionsCtx, {
      type: "polarArea",
      data: {
        labels: ["Europe", "Asie", "Amérique", "Afrique"],
        datasets: [
          {
            data: [40, 30, 20, 10],
            backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
      },
    })
  }

  // Convertisseur de devises
  function initCurrencyConverter() {
    const convertBtn = document.getElementById("convertBtn")
    const resultDiv = document.getElementById("conversionResult")

    convertBtn.addEventListener("click", async () => {
      const amount = document.getElementById("amount").value
      const from = document.getElementById("fromCurrency").value
      const to = document.getElementById("toCurrency").value

      try {
        const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`)
        const data = await response.json()
        const rate = data.rates[to]
        const result = (amount * rate).toFixed(2)
        resultDiv.textContent = `${amount} ${from} = ${result} ${to}`
      } catch (error) {
        resultDiv.textContent = "Erreur de conversion"
      }
    })
  }

  // Citation du jour
  function initQuoteWidget() {
    const quoteText = document.getElementById("quoteText")
    const quoteAuthor = document.getElementById("quoteAuthor")
    const newQuoteBtn = document.getElementById("newQuoteBtn")

    async function loadQuote() {
      try {
        const response = await fetch("https://api.quotable.io/random")
        const data = await response.json()
        quoteText.textContent = `"${data.content}"`
        quoteAuthor.textContent = `— ${data.author}`
      } catch (error) {
        quoteText.textContent = "Erreur de chargement"
        quoteAuthor.textContent = ""
      }
    }

    newQuoteBtn.addEventListener("click", loadQuote)
    loadQuote()
  }

  // Initialisation
  document.addEventListener("DOMContentLoaded", () => {
    updateStats()

    // Attendre que Chart.js soit chargé
    if (typeof Chart !== "undefined") {
      initCharts()
    }

    initCurrencyConverter()
    initQuoteWidget()
  })
})()
