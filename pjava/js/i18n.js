// Système d'internationalisation
;(() => {
  const translations = {
    fr: {
      // Login
      "login.welcome": "Bienvenue ! Connectez-vous à votre compte",
      "login.username": "Nom d'utilisateur",
      "login.password": "Mot de passe",
      "login.submit": "Se connecter",
      "login.hint": "Indice: admin / admin",
      "login.error": "Identifiants incorrects",

      // Navigation
      "nav.dashboard": "Tableau de bord",
      "nav.products": "Produits",
      "nav.orders": "Commandes",
      "nav.users": "Utilisateurs",
      "nav.clients": "Clients",
      "nav.invoices": "Factures",
      "nav.logout": "Déconnexion",

      // Dashboard
      "dashboard.title": "Tableau de bord",
      "dashboard.totalProducts": "Produits",
      "dashboard.totalOrders": "Commandes",
      "dashboard.totalClients": "Clients",
      "dashboard.revenue": "Revenus",
      "dashboard.analytics": "Analyses",
      "dashboard.salesTrend": "Tendance des ventes",
      "dashboard.productCategories": "Catégories de produits",
      "dashboard.orderStatus": "Statut des commandes",
      "dashboard.revenueSource": "Sources de revenus",
      "dashboard.performance": "Performance",
      "dashboard.regions": "Ventes régionales",
      "dashboard.widgets": "Widgets API",
      "dashboard.currencyConverter": "Convertisseur de devises",
      "dashboard.dailyQuote": "Citation du jour",
      "dashboard.newQuote": "Nouvelle citation",

      // Products
      "products.title": "Produits",
      "products.list": "Liste des produits",
      "products.add": "Ajouter un produit",
      "products.edit": "Modifier le produit",
      "products.name": "Nom",
      "products.category": "Catégorie",
      "products.price": "Prix",
      "products.stock": "Stock",
      "products.actions": "Actions",
      "products.search": "Rechercher...",
      "products.save": "Enregistrer",
      "products.cancel": "Annuler",

      // Orders
      "orders.title": "Commandes",
      "orders.list": "Liste des commandes",
      "orders.add": "Ajouter une commande",
      "orders.edit": "Modifier la commande",
      "orders.client": "Client",
      "orders.product": "Produit",
      "orders.quantity": "Quantité",
      "orders.total": "Total",
      "orders.status": "Statut",
      "orders.date": "Date",
      "orders.actions": "Actions",
      "orders.save": "Enregistrer",
      "orders.cancel": "Annuler",

      // Users
      "users.title": "Utilisateurs",
      "users.list": "Liste des utilisateurs",
      "users.add": "Ajouter un utilisateur",
      "users.edit": "Modifier l'utilisateur",
      "users.name": "Nom",
      "users.email": "Email",
      "users.role": "Rôle",
      "users.status": "Statut",
      "users.actions": "Actions",
      "users.save": "Enregistrer",
      "users.cancel": "Annuler",

      // Clients
      "clients.title": "Clients",
      "clients.list": "Liste des clients",
      "clients.add": "Ajouter un client",
      "clients.edit": "Modifier le client",
      "clients.name": "Nom",
      "clients.email": "Email",
      "clients.phone": "Téléphone",
      "clients.address": "Adresse",
      "clients.actions": "Actions",
      "clients.save": "Enregistrer",
      "clients.cancel": "Annuler",

      // Invoices
      "invoices.title": "Factures",
      "invoices.list": "Liste des factures",
      "invoices.add": "Créer une facture",
      "invoices.edit": "Modifier la facture",
      "invoices.client": "Client",
      "invoices.date": "Date",
      "invoices.total": "Total",
      "invoices.status": "Statut",
      "invoices.actions": "Actions",
      "invoices.items": "Articles",
      "invoices.addItem": "Ajouter un article",
      "invoices.save": "Enregistrer",
      "invoices.cancel": "Annuler",
    },
    en: {
      // Login
      "login.welcome": "Welcome! Login to your account",
      "login.username": "Username",
      "login.password": "Password",
      "login.submit": "Login",
      "login.hint": "Hint: admin / admin",
      "login.error": "Invalid credentials",

      // Navigation
      "nav.dashboard": "Dashboard",
      "nav.products": "Products",
      "nav.orders": "Orders",
      "nav.users": "Users",
      "nav.clients": "Clients",
      "nav.invoices": "Invoices",
      "nav.logout": "Logout",

      // Dashboard
      "dashboard.title": "Dashboard",
      "dashboard.totalProducts": "Products",
      "dashboard.totalOrders": "Orders",
      "dashboard.totalClients": "Clients",
      "dashboard.revenue": "Revenue",
      "dashboard.analytics": "Analytics",
      "dashboard.salesTrend": "Sales Trend",
      "dashboard.productCategories": "Product Categories",
      "dashboard.orderStatus": "Order Status",
      "dashboard.revenueSource": "Revenue Sources",
      "dashboard.performance": "Performance",
      "dashboard.regions": "Regional Sales",
      "dashboard.widgets": "API Widgets",
      "dashboard.currencyConverter": "Currency Converter",
      "dashboard.dailyQuote": "Daily Quote",
      "dashboard.newQuote": "New Quote",

      // Products
      "products.title": "Products",
      "products.list": "Product List",
      "products.add": "Add Product",
      "products.edit": "Edit Product",
      "products.name": "Name",
      "products.category": "Category",
      "products.price": "Price",
      "products.stock": "Stock",
      "products.actions": "Actions",
      "products.search": "Search...",
      "products.save": "Save",
      "products.cancel": "Cancel",

      // Orders
      "orders.title": "Orders",
      "orders.list": "Orders List",
      "orders.add": "Add Order",
      "orders.edit": "Edit Order",
      "orders.client": "Client",
      "orders.product": "Product",
      "orders.quantity": "Quantity",
      "orders.total": "Total",
      "orders.status": "Status",
      "orders.date": "Date",
      "orders.actions": "Actions",
      "orders.save": "Save",
      "orders.cancel": "Cancel",

      // Users
      "users.title": "Users",
      "users.list": "Users List",
      "users.add": "Add User",
      "users.edit": "Edit User",
      "users.name": "Name",
      "users.email": "Email",
      "users.role": "Role",
      "users.status": "Status",
      "users.actions": "Actions",
      "users.save": "Save",
      "users.cancel": "Cancel",

      // Clients
      "clients.title": "Clients",
      "clients.list": "Clients List",
      "clients.add": "Add Client",
      "clients.edit": "Edit Client",
      "clients.name": "Name",
      "clients.email": "Email",
      "clients.phone": "Phone",
      "clients.address": "Address",
      "clients.actions": "Actions",
      "clients.save": "Save",
      "clients.cancel": "Cancel",

      // Invoices
      "invoices.title": "Invoices",
      "invoices.list": "Invoices List",
      "invoices.add": "Create Invoice",
      "invoices.edit": "Edit Invoice",
      "invoices.client": "Client",
      "invoices.date": "Date",
      "invoices.total": "Total",
      "invoices.status": "Status",
      "invoices.actions": "Actions",
      "invoices.items": "Items",
      "invoices.addItem": "Add Item",
      "invoices.save": "Save",
      "invoices.cancel": "Cancel",
    },
    ar: {
      // Login
      "login.welcome": "مرحبا! قم بتسجيل الدخول إلى حسابك",
      "login.username": "اسم المستخدم",
      "login.password": "كلمة المرور",
      "login.submit": "تسجيل الدخول",
      "login.hint": "تلميح: admin / admin",
      "login.error": "بيانات اعتماد غير صالحة",

      // Navigation
      "nav.dashboard": "لوحة التحكم",
      "nav.products": "المنتجات",
      "nav.orders": "الطلبات",
      "nav.users": "المستخدمون",
      "nav.clients": "العملاء",
      "nav.invoices": "الفواتير",
      "nav.logout": "تسجيل الخروج",

      // Dashboard
      "dashboard.title": "لوحة التحكم",
      "dashboard.totalProducts": "المنتجات",
      "dashboard.totalOrders": "الطلبات",
      "dashboard.totalClients": "العملاء",
      "dashboard.revenue": "الإيرادات",
      "dashboard.analytics": "التحليلات",
      "dashboard.salesTrend": "اتجاه المبيعات",
      "dashboard.productCategories": "فئات المنتجات",
      "dashboard.orderStatus": "حالة الطلب",
      "dashboard.revenueSource": "مصادر الإيرادات",
      "dashboard.performance": "الأداء",
      "dashboard.regions": "المبيعات الإقليمية",
      "dashboard.widgets": "أدوات API",
      "dashboard.currencyConverter": "محول العملات",
      "dashboard.dailyQuote": "اقتباس اليوم",
      "dashboard.newQuote": "اقتباس جديد",

      // Products
      "products.title": "المنتجات",
      "products.list": "قائمة المنتجات",
      "products.add": "إضافة منتج",
      "products.edit": "تعديل المنتج",
      "products.name": "الاسم",
      "products.category": "الفئة",
      "products.price": "السعر",
      "products.stock": "المخزون",
      "products.actions": "الإجراءات",
      "products.search": "بحث...",
      "products.save": "حفظ",
      "products.cancel": "إلغاء",

      // Orders
      "orders.title": "الطلبات",
      "orders.list": "قائمة الطلبات",
      "orders.add": "إضافة طلب",
      "orders.edit": "تعديل الطلب",
      "orders.client": "العميل",
      "orders.product": "المنتج",
      "orders.quantity": "الكمية",
      "orders.total": "المجموع",
      "orders.status": "الحالة",
      "orders.date": "التاريخ",
      "orders.actions": "الإجراءات",
      "orders.save": "حفظ",
      "orders.cancel": "إلغاء",

      // Users
      "users.title": "المستخدمون",
      "users.list": "قائمة المستخدمين",
      "users.add": "إضافة مستخدم",
      "users.edit": "تعديل المستخدم",
      "users.name": "الاسم",
      "users.email": "البريد الإلكتروني",
      "users.role": "الدور",
      "users.status": "الحالة",
      "users.actions": "الإجراءات",
      "users.save": "حفظ",
      "users.cancel": "إلغاء",

      // Clients
      "clients.title": "العملاء",
      "clients.list": "قائمة العملاء",
      "clients.add": "إضافة عميل",
      "clients.edit": "تعديل العميل",
      "clients.name": "الاسم",
      "clients.email": "البريد الإلكتروني",
      "clients.phone": "الهاتف",
      "clients.address": "العنوان",
      "clients.actions": "الإجراءات",
      "clients.save": "حفظ",
      "clients.cancel": "إلغاء",

      // Invoices
      "invoices.title": "الفواتير",
      "invoices.list": "قائمة الفواتير",
      "invoices.add": "إنشاء فاتورة",
      "invoices.edit": "تعديل الفاتورة",
      "invoices.client": "العميل",
      "invoices.date": "التاريخ",
      "invoices.total": "المجموع",
      "invoices.status": "الحالة",
      "invoices.actions": "الإجراءات",
      "invoices.items": "العناصر",
      "invoices.addItem": "إضافة عنصر",
      "invoices.save": "حفظ",
      "invoices.cancel": "إلغاء",
    },
  }

  let currentLang = localStorage.getItem("mymanager_lang") || "fr"

  // Traduire un texte
  function t(key) {
    return translations[currentLang][key] || key
  }

  // Changer la langue
  function setLanguage(lang) {
    if (translations[lang]) {
      currentLang = lang
      localStorage.setItem("mymanager_lang", lang)
      updatePage()
      updateLanguageButtons()
    }
  }

  // Mettre à jour tous les textes de la page
  function updatePage() {
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.getAttribute("data-i18n")
      element.textContent = t(key)
    })

    // Appliquer la direction RTL pour l'arabe
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr"
    document.documentElement.lang = currentLang
  }

  // Mettre à jour les boutons de langue
  function updateLanguageButtons() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const lang = btn.getAttribute("data-lang")
      if (lang === currentLang) {
        btn.classList.add("active")
      } else {
        btn.classList.remove("active")
      }
    })
  }

  // Initialisation
  document.addEventListener("DOMContentLoaded", () => {
    // Gérer les clics sur les boutons de langue
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const lang = this.getAttribute("data-lang")
        setLanguage(lang)
      })
    })

    // Appliquer la langue initiale
    updatePage()
    updateLanguageButtons()
  })

  // Exposer globalement
  window.i18n = {
    t,
    setLanguage,
    getCurrentLanguage: () => currentLang,
  }
})()
