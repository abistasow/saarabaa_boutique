let salesChartInstance = null;
let stockChartInstance = null;

document.addEventListener('DOMContentLoaded', async() => {
    await app.loadData();

    const loginSection = document.getElementById('loginSection');
    const dashboard = document.getElementById('adminDashboard');
    const loginForm = document.getElementById('loginForm');
    const logoutBtn = document.getElementById('logoutBtn');

    // التحقق من حالة الجلسة
    if (sessionStorage.getItem('adminLoggedIn') === 'true') {
        showDashboard();
    }

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;

        if (app.checkAdminAuth(user, pass)) {
            sessionStorage.setItem('adminLoggedIn', 'true');
            showDashboard();
        } else {
            alert(app.t('alert_invalid_login'));
        }
    });

    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        sessionStorage.removeItem('adminLoggedIn');
        window.location.reload();
    });

    // تصدير الطلبات إلى CSV
    const exportOrdersBtn = document.getElementById('exportOrdersBtn');
    if (exportOrdersBtn) {
        exportOrdersBtn.addEventListener('click', () => {
            if (app.orders.length === 0) {
                alert(app.t('no_orders_found') || 'لا توجد طلبات للتصدير');
                return;
            }

            // تجهيز ترويسة الأعمدة (الهيدر)
            const headers = [
                app.t('order_no'),
                app.t('date'),
                app.t('customer'),
                'الهاتف', // Phone
                app.t('total'),
                app.t('details')
            ];

            // تحويل بيانات الطلبات إلى صفوف
            const rows = app.orders.map(order => {
                // تجميع تفاصيل المنتجات في نص واحد داخل الخلية
                const itemsStr = order.items.map(i => `${i.quantity}x ${app.getLocalized(i.name)}`).join(' + ');
                // تنظيف النصوص من علامات التنصيص لتجنب كسر ملف الـ CSV وتغليفها باقتباس مزدوج
                const safeItemsStr = `"${itemsStr.replace(/"/g, '""')}"`;
                const safeName = `"${(order.customer.name || '').replace(/"/g, '""')}"`;
                const safePhone = `"${order.customer.phone || ''}"`;

                return [order.id, `"${order.date}"`, safeName, safePhone, order.total.toFixed(2), safeItemsStr].join(',');
            });

            const csvContent = [headers.join(','), ...rows].join('\n');

            // إضافة علامة BOM (Byte Order Mark) لضمان قراءة Excel للغة العربية بدون مشاكل
            const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `orders_export_${new Date().toISOString().slice(0,10)}.csv`;
            link.click();
        });
    }

    // حذف جميع الطلبات
    const clearOrdersBtn = document.getElementById('clearOrdersBtn');
    if (clearOrdersBtn) {
        clearOrdersBtn.addEventListener('click', () => {
            if (app.orders.length === 0) {
                alert(app.t('no_orders_found') || 'لا توجد طلبات للحذف');
                return;
            }
            if (confirm(app.t('alert_clear_orders_confirm'))) {
                app.orders = [];
                app.saveData();
                showDashboard(); // إعادة تحديث الإحصائيات والجداول والمخططات
            }
        });
    }

    // تعبئة قائمة التصنيفات برمجياً
    function populateCategories() {
        const catSelect = document.getElementById('editProductCategory');
        if (catSelect) {
            catSelect.innerHTML = app.categories.map(cat => `<option value="${cat}">${cat}</option>`).join('');
        }
    }

    // إضافة تصنيف جديد
    const addNewCategoryBtn = document.getElementById('addNewCategoryBtn');
    if (addNewCategoryBtn) {
        addNewCategoryBtn.addEventListener('click', () => {
            const newCat = prompt(app.t('prompt_new_category'));
            if (newCat && newCat.trim() !== '') {
                const trimmed = newCat.trim();
                if (!app.categories.includes(trimmed)) {
                    app.categories.push(trimmed);
                    app.saveData();
                    populateCategories(); // إعادة رسم القائمة
                    document.getElementById('editProductCategory').value = trimmed; // اختياره تلقائياً
                } else {
                    alert(app.t('alert_category_exists'));
                }
            }
        });
    }

    function showDashboard() {
        loginSection.style.display = 'none';
        dashboard.style.display = 'block';
        logoutBtn.style.display = 'inline';

        document.getElementById('totalProducts').textContent = app.products.length;
        document.getElementById('totalOrders').textContent = app.orders.length;

        const sales = app.orders.reduce((sum, order) => sum + order.total, 0);
        document.getElementById('totalSales').textContent = sales.toFixed(2) + ' ' + app.t('currency');

        // افتراض أن هامش الربح هو 35% من إجمالي المبيعات كمتوسط
        const profit = sales * 0.35;
        document.getElementById('totalProfit').textContent = profit.toFixed(2) + ' ' + app.t('currency');

        renderAdminProducts();
        renderAdminOrders();
        renderCharts();
        populateCategories();
    }

    function renderCharts() {
        Chart.defaults.color = document.body.classList.contains('dark-mode') ? '#e0e0e0' : '#666';
        Chart.defaults.font.family = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";

        // تدمير المخططات السابقة إن وجدت لتحديثها بسلاسة
        if (salesChartInstance) salesChartInstance.destroy();
        if (stockChartInstance) stockChartInstance.destroy();

        // رسم مخطط المبيعات (خطي)
        const ctxSales = document.getElementById('salesChart').getContext('2d');
        salesChartInstance = new Chart(ctxSales, {
            type: 'line',
            data: {
                labels: app.orders.map(o => `#${o.id}`), // أرقام الطلبات
                datasets: [{
                    label: app.t('total_sales'),
                    data: app.orders.map(o => o.total),
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.2)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: { responsive: true }
        });

        // رسم مخطط المخزون (أعمدة)
        const ctxStock = document.getElementById('stockChart').getContext('2d');
        stockChartInstance = new Chart(ctxStock, {
            type: 'bar',
            data: {
                labels: app.products.map(p => {
                    const n = app.getLocalized(p.name);
                    return n.length > 12 ? n.substring(0, 12) + '...' : n;
                }),
                datasets: [{
                    label: app.t('th_stock'),
                    data: app.products.map(p => p.stock),
                    // المنتجات التي مخزونها أقل من 5 تظهر باللون الأحمر كتحذير
                    backgroundColor: app.products.map(p => p.stock <= 5 ? '#ff4757' : '#2ed573')
                }]
            },
            options: { responsive: true }
        });
    }

    function renderAdminProducts() {
        const tbody = document.getElementById('adminProductsList');
        if (!tbody) return;

        tbody.innerHTML = app.products.map(product => `
            <tr style="border-bottom: 1px solid #eee;">
                <td style="padding: 1rem;"><img src="${product.image}" width="50" height="50" loading="lazy" style="border-radius:5px; object-fit:cover;"></td>
                <td style="padding: 1rem;">${app.getLocalized(product.name)}</td>
                <td style="padding: 1rem;">${product.price} ${app.t('currency')}</td>
                <td style="padding: 1rem;">${product.stock}</td>
                <td style="padding: 1rem; text-align: center;">
                    <button class="btn print-barcode" data-id="${product.id}" style="padding: 5px 10px; width: auto; display: inline-block; background: #9b59b6; margin-left: 5px;">${app.t('btn_print_barcode')}</button>
                    <button class="btn edit-product" data-id="${product.id}" style="padding: 5px 15px; width: auto; display: inline-block; background: #3498db; margin-left: 5px;">${app.t('btn_edit')}</button>
                    <button class="btn btn-danger delete-product" data-id="${product.id}" style="padding: 5px 15px; width: auto; display: inline-block;">${app.t('btn_delete')}</button>
                </td>
            </tr>
        `).join('');
    }

    function renderAdminOrders() {
        const tbody = document.getElementById('adminOrdersList');
        if (!tbody) return;

        if (app.orders.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" style="padding: 1rem; text-align: center;">لا توجد طلبات حتى الآن</td></tr>`;
            return;
        }

        tbody.innerHTML = [...app.orders].reverse().map(order => `
            <tr style="border-bottom: 1px solid #eee;">
                <td style="padding: 1rem;">#${order.id}</td>
                <td style="padding: 1rem;">${order.customer.name}<br><small style="color:#666;">${order.customer.phone}</small></td>
                <td style="padding: 1rem;">${order.date}</td>
                <td style="padding: 1rem; font-weight: bold;">${order.total.toFixed(2)} ${app.t('currency')}</td>
                <td style="padding: 1rem; text-align: center;"><span style="background: #2ed573; color: white; padding: 3px 8px; border-radius: 12px; font-size: 0.8rem;">مكتمل</span></td>
            </tr>
        `).join('');
    }

    // التعامل مع رفع الصورة وضغطها وتحويلها إلى Base64
    const imageFileInput = document.getElementById('editProductImageFile');
    const imageBase64Input = document.getElementById('editProductImageBase64');
    const imagePreview = document.getElementById('editProductImagePreview');

    if (imageFileInput) {
        imageFileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    const img = new Image();
                    img.onload = function() {
                        // ضغط الصورة لكي لا تتجاوز مساحة التخزين المحلي
                        const canvas = document.createElement('canvas');
                        const MAX_WIDTH = 800;
                        let width = img.width;
                        let height = img.height;
                        if (width > MAX_WIDTH) {
                            height *= MAX_WIDTH / width;
                            width = MAX_WIDTH;
                        }
                        canvas.width = width;
                        canvas.height = height;
                        const ctx = canvas.getContext('2d');
                        ctx.drawImage(img, 0, 0, width, height);
                        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
                        imageBase64Input.value = dataUrl;
                        imagePreview.src = dataUrl;
                        imagePreview.style.display = 'inline-block';
                    };
                    img.src = event.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // التعامل مع أزرار الحذف والتعديل وإغلاق النافذة
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-product')) {
            if (confirm(app.t('alert_delete_confirm'))) {
                const id = e.target.dataset.id;
                app.products = app.products.filter(p => String(p.id) !== String(id));
                app.saveData();
                renderAdminProducts();
                document.getElementById('totalProducts').textContent = app.products.length;
                renderCharts(); // تحديث المخططات بعد الحذف
            }
        }

        // طباعة الباركود
        if (e.target.classList.contains('print-barcode')) {
            const id = e.target.dataset.id;
            const product = app.products.find(p => String(p.id) === String(id));
            if (product) {
                const barcodeValue = product.barcode || product.id.toString();
                JsBarcode("#barcodeCanvas", barcodeValue, {
                    format: "CODE128",
                    lineColor: "#000",
                    width: 2,
                    height: 80,
                    displayValue: true
                });
                document.getElementById('barcodeProductName').textContent = app.getLocalized(product.name);
                document.getElementById('barcodeProductPrice').textContent = `${product.price.toFixed(2)} ${app.t('currency')}`;

                const printArea = document.getElementById('barcodePrintArea');
                printArea.style.display = 'block';
                window.print();
                printArea.style.display = 'none';
            }
        }

        // إضافة منتج جديد
        const addNewProductBtn = document.getElementById('addNewProductBtn');
        if (e.target === addNewProductBtn) {
            document.getElementById('editProductId').value = '';
            document.getElementById('editProductName').value = '';
            document.getElementById('editProductPrice').value = '';
            document.getElementById('editProductStock').value = '';
            document.getElementById('editProductBarcode').value = '';
            document.getElementById('editProductRating').value = '4.5';
            document.getElementById('editProductReviewsCount').value = '0';
            document.getElementById('editProductImageFile').value = '';
            document.getElementById('editProductImageBase64').value = '';
            document.getElementById('editProductImagePreview').style.display = 'none';
            document.getElementById('editProductImagePreview').src = '';
            document.getElementById('editProductDesc').value = '';

            populateCategories();
            const catElement = document.getElementById('editProductCategory');
            if (catElement && app.categories.length > 0) catElement.value = app.categories[0];

            document.getElementById('productModalTitle').textContent = app.t('modal_add');
            document.getElementById('editProductModal').style.display = 'block';
        }

        if (e.target.classList.contains('edit-product')) {
            const id = e.target.dataset.id;
            const product = app.products.find(p => String(p.id) === String(id));
            if (product) {
                document.getElementById('editProductId').value = product.id;
                document.getElementById('editProductName').value = app.getLocalized(product.name);
                document.getElementById('editProductPrice').value = product.price;
                document.getElementById('editProductStock').value = product.stock;
                document.getElementById('editProductBarcode').value = product.barcode || '';
                document.getElementById('editProductRating').value = product.rating || 4.5;
                document.getElementById('editProductReviewsCount').value = product.reviewsCount || 0;

                document.getElementById('editProductImageFile').value = '';
                document.getElementById('editProductImageBase64').value = product.image;
                const preview = document.getElementById('editProductImagePreview');
                if (product.image) {
                    preview.src = product.image;
                    preview.style.display = 'inline-block';
                } else {
                    preview.style.display = 'none';
                }
                document.getElementById('editProductDesc').value = app.getLocalized(product.description);

                populateCategories();
                const catElement = document.getElementById('editProductCategory');
                if (catElement && product.category) {
                    if (!app.categories.includes(product.category)) {
                        app.categories.push(product.category);
                        app.saveData();
                        populateCategories();
                    }
                    catElement.value = product.category;
                }

                document.getElementById('productModalTitle').textContent = app.t('modal_edit');
                document.getElementById('editProductModal').style.display = 'block';
            }
        }

        if (e.target.classList.contains('edit-close') || e.target.id === 'editProductModal') {
            document.getElementById('editProductModal').style.display = 'none';
        }
    });

    // حفظ تعديلات المنتج
    const editForm = document.getElementById('editProductForm');
    if (editForm) {
        editForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const idValue = document.getElementById('editProductId').value;
            const name = document.getElementById('editProductName').value;
            const price = parseFloat(document.getElementById('editProductPrice').value);
            const stock = parseInt(document.getElementById('editProductStock').value);
            const barcode = document.getElementById('editProductBarcode').value;
            const rating = parseFloat(document.getElementById('editProductRating').value);
            const reviewsCount = parseInt(document.getElementById('editProductReviewsCount').value);
            const image = document.getElementById('editProductImageBase64').value;
            const description = document.getElementById('editProductDesc').value;
            const categoryElement = document.getElementById('editProductCategory');
            const category = categoryElement ? categoryElement.value : (app.categories[0] || 'أخرى');

            if (idValue) {
                // تحديث منتج موجود
                const id = idValue;
                const product = app.products.find(p => String(p.id) === String(id));
                if (product) {
                    if (typeof product.name === 'object') {
                        product.name[app.lang] = name;
                    } else {
                        product.name = { ar: product.name, [app.lang]: name };
                    }

                    if (typeof product.description === 'object') {
                        product.description[app.lang] = description;
                    } else {
                        product.description = { ar: product.description, [app.lang]: description };
                    }
                    product.price = price;
                    product.stock = stock;
                    product.barcode = barcode;
                    product.rating = rating;
                    product.reviewsCount = reviewsCount;
                    product.image = image;
                    product.category = category;
                }
            } else {
                // إنشاء منتج جديد وتوليد ID فريد له
                const newProduct = {
                    id: Date.now(),
                    name: { ar: name, [app.lang]: name },
                    price,
                    stock,
                    barcode,
                    rating,
                    reviewsCount,
                    image,
                    description: { ar: description, [app.lang]: description },
                    category
                };
                app.products.push(newProduct);
            }

            app.saveData();
            document.getElementById('editProductModal').style.display = 'none';
            renderAdminProducts();
            document.getElementById('totalProducts').textContent = app.products.length;
            renderCharts(); // تحديث المخططات بعد الإضافة أو التعديل
        });
    }
});