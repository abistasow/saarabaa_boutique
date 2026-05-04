// saarabaa_boutique - Shared Utilities
class BoutiqueApp {
    constructor() {
        this.products = [];
        this.cart = [];
        this.orders = [];
        this.admin = null;
        this.theme = localStorage.getItem('boutiqueTheme') || 'light';
        this.lang = localStorage.getItem('boutiqueLang') || 'ar';
        this.translations = {
            ar: {
                nav_home: "الرئيسية",
                nav_products: "المنتجات",
                nav_cart: "السلة",
                nav_admin: "لوحة التحكم",
                hero_title: "مرحباً بك في saarabaa_boutique",
                hero_desc: "اكتشفي مجموعتنا الأنيقة من الملابس والإكسسوارات الفاخرة",
                btn_shop: "تسوق الآن",
                featured_title: "منتجات مميزة",
                add_cart: "أضف للسلة",
                currency: "CFA",
                stock: "المخزون:",
                piece: "قطعة",
                all_products: "جميع المنتجات",
                search_label: "البحث في المنتجات",
                search_ph: "ابحث بالاسم أو الوصف...",
                filter_label: "التصنيف",
                cat_all: "الكل",
                cat_dresses: "فساتين",
                cat_jackets: "جاكيتات",
                cat_bags: "حقائب",
                cat_shoes: "أحذية",
                cat_accessories: "إكسسوارات",
                cat_perfumes: "عطور",
                cat_electronics: "إلكترونيات",
                cat_books: "كتب",
                cat_other: "أخرى",
                cart_title: "سلة التسوق",
                empty_cart: "السلة فارغة",
                no_items: "لم تقم بإضافة أي منتجات بعد",
                order_summary: "ملخص الطلب",
                btn_checkout: "المتابعة للدفع",
                btn_delete: "حذف",
                checkout_title: "إتمام الطلب",
                full_name: "الاسم الكامل",
                email: "البريد الإلكتروني",
                phone: "رقم الهاتف",
                card_num: "بطاقة الدفع (محاكاة)",
                expiry: "تاريخ الانتهاء",
                confirm_order: "تأكيد الطلب وطباعة الفاتورة",
                login_title: "تسجيل الدخول",
                user_label: "اسم المستخدم",
                pass_label: "كلمة المرور",
                btn_login: "دخول",
                logout: "تسجيل الخروج",
                back_store: "العودة للمتجر",
                admin_title: "لوحة التحكم - saarabaa_boutique",
                total_prod: "إجمالي المنتجات",
                total_ord: "إجمالي الطلبات",
                total_sales: "إجمالي المبيعات",
                manage_prod: "إدارة المنتجات",
                btn_add_prod: "+ إضافة منتج جديد",
                th_img: "الصورة",
                th_name: "الاسم",
                th_price: "السعر",
                th_stock: "المخزون",
                th_actions: "الإجراءات",
                btn_edit: "تعديل",
                modal_edit: "تعديل المنتج",
                modal_add: "إضافة منتج جديد",
                lbl_desc: "الوصف",
                btn_save: "حفظ",
                btn_print: "طباعة الفاتورة",
                back_home: "العودة للرئيسية",
                invoice_sub: "فاتورة ضريبية مبسطة",
                order_no: "رقم الطلب",
                date: "التاريخ",
                customer: "العميل",
                details: "التفاصيل",
                total: "الإجمالي",
                alert_invalid_login: "بيانات الدخول غير صحيحة",
                alert_delete_confirm: "هل أنت متأكد من حذف هذا المنتج نهائياً؟",
                alert_no_stock: "الكمية غير متوفرة في المخزون",
                processing: "جاري المعالجة...",
                total_profit: "صافي الأرباح (تقديري)",
                sales_chart: "مؤشر المبيعات",
                stock_chart: "حالة المخزون للمنتجات",
                added_success: "تمت إضافة المنتج للسلة بنجاح",
                about_title: "من نحن",
                about_desc: "سارابا بوتيك هو وجهتك الأولى للأزياء الفاخرة والإكسسوارات العصرية. نسعى دائماً لتقديم جودة استثنائية وتجربة تسوق لا تُنسى ترضي ذوقك الرفيع.",
                sort_label: "الترتيب",
                sort_default: "الافتراضي",
                sort_low_high: "الأقل سعراً",
                sort_high_low: "الأعلى سعراً",
                recent_orders: "أحدث الطلبات",
                order_status: "الحالة",
                no_results: "عذراً، لا توجد منتجات تطابق بحثك حالياً.",
                lbl_rating: "التقييم (من 5)",
                lbl_reviews: "عدد المراجعات",
                lbl_barcode: "الباركود",
                btn_whatsapp: "مشاركة عبر واتساب",
                nav_cashier: "الكاشير",
                pos_title: "نظام الكاشير",
                pos_pay: "دفع وإصدار الفاتورة",
                pos_paid: "المبلغ المدفوع:",
                pos_change: "الباقي:",
                pos_empty: "الفاتورة فارغة",
                pos_cash_customer: "عميل نقدي (Cash)",
                pos_scan_barcode: "مسح الباركود",
                pos_barcode_not_found: "المنتج غير موجود",
                btn_print_barcode: "طباعة الباركود",
                nav_orders: "طلباتي",
                track_orders_title: "تتبع طلباتي",
                enter_email_phone: "أدخل البريد الإلكتروني أو رقم الهاتف",
                btn_find_orders: "بحث عن الطلبات",
                no_orders_found: "لم يتم العثور على أي طلبات مسجلة بهذا الحساب.",
                status_completed: "مكتمل",
                out_of_stock: "نفدت الكمية",
                btn_export_csv: "تصدير الطلبات (CSV)",
                btn_clear_orders: "حذف جميع الطلبات",
                alert_clear_orders_confirm: "هل أنت متأكد من حذف جميع الطلبات بشكل نهائي؟ لا يمكن التراجع عن هذا الإجراء.",
                prompt_new_category: "أدخل اسم التصنيف الجديد:",
                alert_category_exists: "هذا التصنيف موجود بالفعل.",
                similar_products: "منتجات مشابهة"
            },
            en: {
                nav_home: "Home",
                nav_products: "Products",
                nav_cart: "Cart",
                nav_admin: "Admin Panel",
                hero_title: "Welcome to saarabaa_boutique",
                hero_desc: "Discover our elegant collection of luxury clothing and accessories",
                btn_shop: "Shop Now",
                featured_title: "Featured Products",
                add_cart: "Add to Cart",
                currency: "CFA",
                stock: "Stock:",
                piece: "pcs",
                all_products: "All Products",
                search_label: "Search Products",
                search_ph: "Search by name or description...",
                filter_label: "Category",
                cat_all: "All",
                cat_dresses: "Dresses",
                cat_jackets: "Jackets",
                cat_bags: "Bags",
                cat_shoes: "Shoes",
                cat_accessories: "Accessories",
                cat_perfumes: "Perfumes",
                cat_electronics: "Electronics",
                cat_books: "Books",
                cat_other: "Other",
                cart_title: "Shopping Cart",
                empty_cart: "Cart is Empty",
                no_items: "You haven't added any products yet",
                order_summary: "Order Summary",
                btn_checkout: "Proceed to Checkout",
                btn_delete: "Delete",
                checkout_title: "Checkout",
                full_name: "Full Name",
                email: "Email",
                phone: "Phone Number",
                card_num: "Payment Card (Mock)",
                expiry: "Expiry Date",
                confirm_order: "Confirm Order & Print Invoice",
                login_title: "Login",
                user_label: "Username",
                pass_label: "Password",
                btn_login: "Login",
                logout: "Logout",
                back_store: "Back to Store",
                admin_title: "Admin Panel",
                total_prod: "Total Products",
                total_ord: "Total Orders",
                total_sales: "Total Sales",
                manage_prod: "Manage Products",
                btn_add_prod: "+ Add New Product",
                th_img: "Image",
                th_name: "Name",
                th_price: "Price",
                th_stock: "Stock",
                th_actions: "Actions",
                btn_edit: "Edit",
                modal_edit: "Edit Product",
                modal_add: "Add New Product",
                lbl_desc: "Description",
                btn_save: "Save",
                btn_print: "Print Invoice",
                back_home: "Back to Home",
                invoice_sub: "Simplified Tax Invoice",
                order_no: "Order No",
                date: "Date",
                customer: "Customer",
                details: "Details",
                total: "Total",
                alert_invalid_login: "Invalid login credentials",
                alert_delete_confirm: "Are you sure you want to permanently delete this product?",
                alert_no_stock: "Quantity not available in stock",
                processing: "Processing...",
                total_profit: "Net Profit (Est.)",
                sales_chart: "Sales Trend",
                stock_chart: "Products Stock Status",
                added_success: "Product successfully added to cart",
                about_title: "About Us",
                about_desc: "saarabaa_boutique is your premier destination for luxury fashion and modern accessories. We strive to provide exceptional quality and an unforgettable shopping experience.",
                sort_label: "Sort By",
                sort_default: "Default",
                sort_low_high: "Price: Low to High",
                sort_high_low: "Price: High to Low",
                recent_orders: "Recent Orders",
                order_status: "Status",
                no_results: "Sorry, no products match your search.",
                lbl_rating: "Rating (out of 5)",
                lbl_reviews: "Reviews Count",
                lbl_barcode: "Barcode",
                btn_whatsapp: "Share via WhatsApp",
                nav_cashier: "POS",
                pos_title: "POS System",
                pos_pay: "Pay & Print Invoice",
                pos_paid: "Paid Amount:",
                pos_change: "Change:",
                pos_empty: "Ticket is empty",
                pos_cash_customer: "Cash Customer",
                pos_scan_barcode: "Scan Barcode",
                pos_barcode_not_found: "Product not found",
                btn_print_barcode: "Print Barcode",
                nav_orders: "My Orders",
                track_orders_title: "Track My Orders",
                enter_email_phone: "Enter Email or Phone Number",
                btn_find_orders: "Find Orders",
                no_orders_found: "No orders found associated with this account.",
                status_completed: "Completed",
                out_of_stock: "Out of Stock",
                btn_export_csv: "Export Orders (CSV)",
                btn_clear_orders: "Clear All Orders",
                alert_clear_orders_confirm: "Are you sure you want to permanently delete all orders? This action cannot be undone.",
                prompt_new_category: "Enter the new category name:",
                alert_category_exists: "This category already exists.",
                similar_products: "Similar Products"
            },
            fr: {
                nav_home: "Accueil",
                nav_products: "Produits",
                nav_cart: "Panier",
                nav_admin: "Administration",
                hero_title: "Bienvenue chez saarabaa_boutique",
                hero_desc: "Découvrez notre élégante collection de vêtements et accessoires",
                btn_shop: "Acheter",
                featured_title: "Produits en Vedette",
                add_cart: "Ajouter au Panier",
                currency: "CFA",
                stock: "Stock:",
                piece: "pcs",
                all_products: "Tous les Produits",
                search_label: "Rechercher",
                search_ph: "Chercher par nom ou description...",
                filter_label: "Catégorie",
                cat_all: "Tout",
                cat_dresses: "Robes",
                cat_jackets: "Vestes",
                cat_bags: "Sacs",
                cat_shoes: "Chaussures",
                cat_accessories: "Accessoires",
                cat_perfumes: "Parfums",
                cat_electronics: "Électronique",
                cat_books: "Livres",
                cat_other: "Autre",
                cart_title: "Panier d'Achat",
                empty_cart: "Panier Vide",
                no_items: "Vous n'avez pas encore ajouté de produits",
                order_summary: "Résumé de la Commande",
                btn_checkout: "Passer à la Caisse",
                btn_delete: "Supprimer",
                checkout_title: "Caisse",
                full_name: "Nom Complet",
                email: "Email",
                phone: "Téléphone",
                card_num: "Carte de Paiement (Fausse)",
                expiry: "Date d'Expiration",
                confirm_order: "Confirmer la Commande et Imprimer",
                login_title: "Connexion",
                user_label: "Nom d'utilisateur",
                pass_label: "Mot de passe",
                btn_login: "Connexion",
                logout: "Déconnexion",
                back_store: "Retour au Magasin",
                admin_title: "Panneau d'Administration",
                total_prod: "Total Produits",
                total_ord: "Total Commandes",
                total_sales: "Ventes Totales",
                manage_prod: "Gérer les Produits",
                btn_add_prod: "+ Ajouter un Produit",
                th_img: "Image",
                th_name: "Nom",
                th_price: "Prix",
                th_stock: "Stock",
                th_actions: "Actions",
                btn_edit: "Modifier",
                modal_edit: "Modifier le Produit",
                modal_add: "Ajouter un Produit",
                lbl_desc: "Description",
                btn_save: "Enregistrer",
                btn_print: "Imprimer la Facture",
                back_home: "Retour à l'Accueil",
                invoice_sub: "Facture Fiscale Simplifiée",
                order_no: "N° de Commande",
                date: "Date",
                customer: "Client",
                details: "Détails",
                total: "Total",
                alert_invalid_login: "Identifiants de connexion invalides",
                alert_delete_confirm: "Êtes-vous sûr de vouloir supprimer ce produit définitivement ?",
                alert_no_stock: "Quantité non disponible en stock",
                processing: "Traitement en cours...",
                total_profit: "Bénéfice Net (Est.)",
                sales_chart: "Tendance des Ventes",
                stock_chart: "État du Stock des Produits",
                added_success: "Produit ajouté au panier avec succès",
                about_title: "À Propos de Nous",
                about_desc: "saarabaa_boutique est votre destination de choix pour la mode de luxe et les accessoires modernes. Nous nous efforçons de fournir une qualité exceptionnelle et une expérience d'achat inoubliable.",
                sort_label: "Trier Par",
                sort_default: "Défaut",
                sort_low_high: "Prix: Croissant",
                sort_high_low: "Prix: Décroissant",
                recent_orders: "Commandes Récentes",
                order_status: "Statut",
                no_results: "Désolé, aucun produit ne correspond à votre recherche.",
                lbl_rating: "Évaluation (sur 5)",
                lbl_reviews: "Nombre d'avis",
                lbl_barcode: "Code-barres",
                btn_whatsapp: "Partager via WhatsApp",
                nav_cashier: "Caisse",
                pos_title: "Système de Caisse",
                pos_pay: "Payer et Imprimer",
                pos_paid: "Montant Payé:",
                pos_change: "Monnaie:",
                pos_empty: "Le ticket est vide",
                pos_cash_customer: "Client Espèces",
                pos_scan_barcode: "Scanner Code-barres",
                pos_barcode_not_found: "Produit introuvable",
                btn_print_barcode: "Imprimer Code-barres",
                nav_orders: "Mes Commandes",
                track_orders_title: "Suivre mes commandes",
                enter_email_phone: "Entrez l'e-mail ou le numéro de téléphone",
                btn_find_orders: "Trouver les commandes",
                no_orders_found: "Aucune commande correspondante trouvée.",
                status_completed: "Terminé",
                out_of_stock: "Rupture de stock",
                btn_export_csv: "Exporter les commandes (CSV)",
                btn_clear_orders: "Effacer toutes les commandes",
                alert_clear_orders_confirm: "Êtes-vous sûr de vouloir supprimer définitivement toutes les commandes ? Cette action est irréversible.",
                prompt_new_category: "Entrez le nouveau nom de la catégorie:",
                alert_category_exists: "Cette catégorie existe déjà.",
                similar_products: "Produits Similaires"
            }
        };
        this.init();
    }

    init() {
        document.documentElement.lang = this.lang;
        document.documentElement.dir = this.lang === 'ar' ? 'rtl' : 'ltr';
        this.loadData();
        this.attachEventListeners();
        this.updateCartUI();
        this.applyLanguageBindings();
        this.applyTheme();
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('boutiqueTheme', this.theme);
        this.applyTheme();
    }

    applyTheme() {
        if (this.theme === 'dark') {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
        document.querySelectorAll('.theme-toggle').forEach(btn => {
            btn.textContent = this.theme === 'dark' ? '☀️' : '🌙';
        });
    }

    t(key) {
        return this.translations[this.lang][key] || key;
    }

    getLocalized(field) {
        if (typeof field === 'object' && field !== null) {
            return field[this.lang] || field['ar'] || Object.values(field)[0] || '';
        }
        return field || '';
    }

    generateStarsHTML(rating = 4.5, count = 0) {
        let starsHtml = '';
        const roundedRating = Math.round(rating);
        for (let i = 1; i <= 5; i++) {
            starsHtml += i <= roundedRating ? '★' : '☆';
        }
        return `<div class="product-rating">
            <span class="stars">${starsHtml}</span>
            <span class="reviews-count">(${count})</span>
        </div>`;
    }

    applyLanguageBindings() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const text = this.t(key);
            if (el.tagName === 'INPUT' && el.hasAttribute('placeholder')) {
                el.placeholder = text;
            } else {
                el.textContent = text;
            }
        });
    }

    setLanguage(lang) {
        localStorage.setItem('boutiqueLang', lang);
        window.location.reload();
    }

    async loadData() {
        let data = JSON.parse(localStorage.getItem('boutiqueData'));
        if (!data) {
            data = await this.getDefaultData();
            localStorage.setItem('boutiqueData', JSON.stringify(data));
        }
        this.products = data.products || [];
        this.cart = data.cart || [];
        this.orders = data.orders || [];
        this.admin = data.admin || { username: 'admin', password: 'admin123' };
        this.categories = data.categories || ['فساتين', 'جاكيتات', 'حقائب', 'أحذية', 'إكسسوارات', 'عطور', 'إلكترونيات', 'كتب', 'أخرى'];
    }

    async getDefaultData() {
        // Load from data.json
        try {
            const response = await fetch('data.json');
            const data = await response.json();
            return data;
        } catch (e) {
            console.warn('Using fallback data');
            return {
                products: [],
                orders: [],
                admin: { username: 'admin', password: 'admin123' },
                categories: ['فساتين', 'جاكيتات', 'حقائب', 'أحذية', 'إكسسوارات', 'عطور', 'إلكترونيات', 'كتب', 'أخرى']
            };
        }
    }

    saveData() {
        localStorage.setItem('boutiqueData', JSON.stringify({
            products: this.products,
            cart: this.cart,
            orders: this.orders,
            admin: this.admin,
            categories: this.categories
        }));
    }

    attachEventListeners() {
        // Cart listeners
        document.addEventListener('click', (e) => {
            if (e.target.closest('.menu-toggle')) {
                document.querySelector('.nav-links').classList.toggle('active');
            }
            if (e.target.classList.contains('lang-btn')) {
                e.target.closest('.custom-dropdown').classList.toggle('show');
            } else if (!e.target.closest('.custom-dropdown')) {
                document.querySelectorAll('.custom-dropdown').forEach(d => d.classList.remove('show'));
            }
            if (e.target.classList.contains('theme-toggle')) {
                this.toggleTheme();
            }
            if (e.target.classList.contains('add-to-cart')) {
                const productId = e.target.dataset.id;
                const added = this.addToCart(productId);
                if (added) {
                    this.animateFlyToCart(e);
                    if (e.target.closest('.modal-content')) {
                        setTimeout(() => this.closeModal(), 300);
                    }
                }
            }
            if (e.target.classList.contains('remove-from-cart')) {
                const index = parseInt(e.target.dataset.index);
                this.removeFromCart(index);
            }
            if (e.target.classList.contains('qty-minus')) {
                const index = parseInt(e.target.dataset.index);
                this.updateQuantity(index, -1);
            }
            if (e.target.classList.contains('qty-plus')) {
                const index = parseInt(e.target.dataset.index);
                this.updateQuantity(index, 1);
            }
        });

        // Sort Dropdown Listener
        const sortSelect = document.getElementById('sortProductsSelect');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                let sorted = [...this.products];
                if (e.target.value === 'low_high') sorted.sort((a, b) => a.price - b.price);
                if (e.target.value === 'high_low') sorted.sort((a, b) => b.price - a.price);
                this.renderProducts(sorted, '#featuredProducts');
            });
        }

        // Modal close
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('close') || e.target.classList.contains('modal')) {
                this.closeModal();
            }
        });
    }

    // Product Methods
    getProductById(id) {
        return this.products.find(p => String(p.id) === String(id));
    }

    // Cart Methods
    addToCart(productId) {
        const product = this.getProductById(productId);
        if (!product) return false;
        if (product.stock <= 0 || isNaN(product.stock)) {
            alert(this.t('alert_no_stock'));
            return false;
        }

        const existingItem = this.cart.find(item => String(item.id) === String(productId));
        if (existingItem) {
            if (existingItem.quantity >= product.stock) {
                alert(this.t('alert_no_stock'));
                return false;
            }
            existingItem.quantity++;
        } else {
            this.cart.push({...product, quantity: 1 });
        }
        this.showToast(this.t('added_success'));
        this.saveData();
        this.updateCartUI();
        this.updateStock(productId);
        return true;
    }

    removeFromCart(index) {
        this.cart.splice(index, 1);
        this.saveData();
        this.updateCartUI();
    }

    updateQuantity(index, change) {
        const item = this.cart[index];
        const newQty = item.quantity + change;
        if (newQty <= 0 || newQty > item.stock) return;

        item.quantity = newQty;
        this.saveData();
        this.updateCartUI();
    }

    getCartTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    updateCartUI() {
        const countElements = document.querySelectorAll('.cart-count');
        countElements.forEach(el => {
            el.textContent = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        });
        this.renderCartPage();
    }

    renderCartPage() {
        const container = document.getElementById('cartContainer');
        if (!container) return; // الخروج إذا لم نكن في صفحة السلة

        const emptyMsg = document.getElementById('emptyCart');
        const itemsDiv = document.getElementById('cartItems');
        const summary = document.getElementById('checkoutSummary');

        if (this.cart.length === 0) {
            emptyMsg.style.display = 'block';
            summary.style.display = 'none';
            itemsDiv.innerHTML = '';
            return;
        }

        emptyMsg.style.display = 'none';

        itemsDiv.innerHTML = this.cart.map((item, index) => `
            <div class="cart-item">
              <img src="${item.image}" alt="${this.getLocalized(item.name)}" loading="lazy" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;">
              <div style="flex: 1;">
                <h4>${this.getLocalized(item.name)}</h4>
                <p>${item.price} ${this.t('currency')} × <span class="qty-display">${item.quantity}</span></p>
              </div>
              <div class="quantity-controls">
                <button class="btn btn-danger qty-minus" data-index="${index}" style="padding: 5px 10px; font-size: 0.9rem;">-</button>
                <span>${item.quantity}</span>
                <button class="btn btn-success qty-plus" data-index="${index}" style="padding: 5px 10px; font-size: 0.9rem;">+</button>
              </div>
              <button class="btn btn-danger remove-from-cart" data-index="${index}" style="padding: 10px;">${this.t('btn_delete')}</button>
            </div>
        `).join('');

        const total = this.getCartTotal();
        const totalEl = document.getElementById('cartTotal');
        if (totalEl) totalEl.textContent = `${total.toFixed(2)} ${this.t('currency')}`;
        summary.style.display = 'block';
    }

    showToast(message) {
        let toast = document.getElementById('toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'toast';
            toast.className = 'toast';
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.className = 'toast show';
        setTimeout(() => { toast.className = toast.className.replace('show', ''); }, 3000);
    }

    // حركة الصورة الطائرة إلى السلة
    animateFlyToCart(event) {
        const button = event.target;
        const card = button.closest('.product-card') || button.closest('.modal-content') || button.parentElement;
        if (!card) return;

        const img = card.querySelector('img');
        const cartIcon = document.querySelector('.cart-icon');
        if (!img || !cartIcon) return;

        const imgRect = img.getBoundingClientRect();
        const cartRect = cartIcon.getBoundingClientRect();
        if (imgRect.width === 0 || imgRect.height === 0) return;

        const flyingImg = img.cloneNode();
        flyingImg.className = 'flying-img';
        flyingImg.style.left = `${imgRect.left}px`;
        flyingImg.style.top = `${imgRect.top}px`;
        flyingImg.style.width = `${imgRect.width}px`;
        flyingImg.style.height = `${imgRect.height}px`;

        document.body.appendChild(flyingImg);
        void flyingImg.offsetWidth; // فرض إعادة الرسم (Reflow)

        // تحريك الصورة إلى موقع السلة مع تصغيرها
        flyingImg.style.left = `${cartRect.left + cartRect.width / 2 - 15}px`;
        flyingImg.style.top = `${cartRect.top + cartRect.height / 2 - 15}px`;
        flyingImg.style.width = '30px';
        flyingImg.style.height = '30px';
        flyingImg.style.opacity = '0.2';

        setTimeout(() => {
            if (document.body.contains(flyingImg)) document.body.removeChild(flyingImg);
            cartIcon.classList.remove('cart-bump');
            void cartIcon.offsetWidth; // إعادة تهيئة الحركة
            cartIcon.classList.add('cart-bump');
        }, 600); // تتوافق مع مدة الـ Transition في CSS
    }

    // Stock Update
    updateStock(productId) {
        const product = this.getProductById(productId);
        if (product) {
            // Stock already checked in addToCart
            this.saveData();
        }
    }

    // Modal
    openModal(content) {
        const modal = document.getElementById('productModal');
        modal.querySelector('.modal-content').innerHTML = content;
        modal.style.display = 'block';
    }

    closeModal() {
        document.getElementById('productModal').style.display = 'none';
    }

    showProductDetails(productId) {
            const product = this.getProductById(productId);
            if (!product) return;

            // البحث عن المنتجات المشابهة (من نفس التصنيف)
            const similarProducts = this.products
                .filter(p => p.category === product.category && String(p.id) !== String(product.id))
                .slice(0, 3); // عرض 3 منتجات مشابهة كحد أقصى

            let similarHtml = '';
            if (similarProducts.length > 0) {
                similarHtml = `
                    <div style="margin-top: 3rem; border-top: 1px solid #ccc; padding-top: 2rem;">
                        <h3 style="margin-bottom: 1.5rem; text-align: center;">${this.t('similar_products')}</h3>
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 1rem;">
                            ${similarProducts.map(p => `
                                <div onclick="app.showProductDetails('${p.id}')" style="cursor: pointer; text-align: center; border-radius: 8px; padding: 10px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
                                    <img src="${p.image}" loading="lazy" style="width: 100%; height: 100px; object-fit: cover; border-radius: 5px; margin-bottom: 10px;">
                                    <h4 style="font-size: 0.9rem; margin-bottom: 5px;">${this.getLocalized(p.name)}</h4>
                                    <div style="color: #667eea; font-weight: bold; font-size: 0.9rem;">${p.price.toFixed(2)} ${this.t('currency')}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }

            const content = `
            <div style="display:flex; gap:2rem; flex-wrap:wrap; align-items:center;">
                <img src="${product.image}" loading="lazy" style="width:100%; max-width:250px; border-radius:10px; object-fit:cover; box-shadow: 0 5px 15px rgba(0,0,0,0.1);">
                <div style="flex:1; min-width:200px;">
                    <h2 style="margin-bottom: 1rem;">${this.getLocalized(product.name)}</h2>
                    ${this.generateStarsHTML(product.rating, product.reviewsCount)}
                    <p style="font-size:1.5rem; font-weight:bold; color:#667eea; margin-bottom:1rem;">${product.price.toFixed(2)} ${this.t('currency')}</p>
                    <p style="margin-bottom:1.5rem; line-height:1.8;">${this.getLocalized(product.description)}</p>
                    <p style="margin-bottom:1.5rem; font-weight:bold; color:${product.stock > 0 ? '#2ed573' : '#ff4757'};">
                        ${product.stock > 0 ? `${this.t('stock')} ${product.stock} ${this.t('piece')}` : this.t('out_of_stock')}
                    </p>
                    ${product.stock > 0
                        ? `<button class="btn add-to-cart" data-id="${product.id}">${this.t('add_cart')}</button>`
                        : `<button class="btn" style="background: #95a5a6; cursor: not-allowed;" disabled>${this.t('out_of_stock')}</button>`
                    }
                </div>
            </div>
            ${similarHtml}
        `;
        this.openModal(content);
    }

    // Checkout & Payment
    async processPayment(formData) {
        // Simulate payment processing
        return new Promise((resolve) => {
            setTimeout(() => {
                const order = {
                    id: Date.now(),
                    items: [...this.cart],
                    total: this.getCartTotal(),
                    customer: {
                        name: formData.name,
                        email: formData.email,
                        phone: formData.phone
                    },
                    date: new Date().toLocaleString('ar-SA')
                };
                this.orders.push(order);
                this.cart = [];
                this.saveData();
                resolve(order);
            }, 2000);
        });
    }

    // Auth
    checkAdminAuth(username, password) {
        return this.admin && this.admin.username === username && this.admin.password === password;
    }

    // Render Helpers
    renderProducts(products = this.products, containerSelector) {
        const container = document.querySelector(containerSelector);
        if (!container) return;

        if (products.length === 0) {
            container.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; color: #666; background: white; border-radius: 15px; box-shadow: 0 5px 15px rgba(0,0,0,0.05);">
                <div style="font-size: 3rem; margin-bottom: 1rem;">🔍</div>
                <h3>${this.t('no_results')}</h3>
            </div>`;
            return;
        }

        container.innerHTML = products.map(product => {
            const isOutOfStock = product.stock <= 0 || isNaN(product.stock);
            return `
      <div class="product-card ${isOutOfStock ? 'out-of-stock-card' : ''}">
        ${isOutOfStock ? `<div class="out-of-stock-badge">${this.t('out_of_stock')}</div>` : ''}
        <img src="${product.image}" alt="${this.getLocalized(product.name)}" class="product-image" loading="lazy" style="cursor:pointer;" onclick="app.showProductDetails('${product.id}')">
        <div class="product-info">
          <h3 class="product-name" style="cursor:pointer;" onclick="app.showProductDetails('${product.id}')">${this.getLocalized(product.name)}</h3>
          ${this.generateStarsHTML(product.rating, product.reviewsCount)}
          <p class="product-desc">${this.getLocalized(product.description)}</p>
          <div class="product-price">${product.price.toFixed(2)} ${this.t('currency')}</div>
          <div class="stock-info" style="color: ${isOutOfStock ? '#ff4757' : '#28a745'};">
            ${isOutOfStock ? this.t('out_of_stock') : `${this.t('stock')} ${product.stock} ${this.t('piece')}`}
          </div>
          ${isOutOfStock 
            ? `<button class="btn" style="background: #95a5a6; cursor: not-allowed;" disabled>${this.t('out_of_stock')}</button>`
            : `<button class="btn add-to-cart" data-id="${product.id}">${this.t('add_cart')}</button>`}
        </div>
      </div>
    `}).join('');
    }
}

// Global app instance
const app = new BoutiqueApp();

// Export for other scripts
window.BoutiqueApp = BoutiqueApp;