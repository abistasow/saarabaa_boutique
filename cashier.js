document.addEventListener('DOMContentLoaded', async() => {
    // تحميل بيانات التطبيق الأساسية
    await app.loadData();

    let posCart = [];
    let html5QrcodeScanner = null;

    const loginForm = document.getElementById('loginForm');
    const loginSection = document.getElementById('loginSection');
    const posDashboard = document.getElementById('posDashboard');
    const logoutBtn = document.getElementById('logoutBtn');

    // معالجة تسجيل الدخول للكاشير
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const user = document.getElementById('username').value;
            const pass = document.getElementById('password').value;

            if (app.checkAdminAuth(user, pass)) {
                loginSection.style.display = 'none';
                posDashboard.style.display = 'block';
                logoutBtn.style.display = 'inline-block';
                renderPosProducts(app.products);
            } else {
                alert(app.t('alert_invalid_login'));
            }
        });
    }

    // تسجيل الخروج
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            loginSection.style.display = 'block';
            posDashboard.style.display = 'none';
            logoutBtn.style.display = 'none';
            if (loginForm) loginForm.reset();
        });
    }

    // فلترة المنتجات حسب التصنيف
    const posCategoryFilter = document.getElementById('posCategoryFilter');
    if (posCategoryFilter) {
        posCategoryFilter.addEventListener('change', (e) => {
            const category = e.target.value;
            let filtered = app.products;
            if (category) {
                filtered = app.products.filter(p => p.category === category);
            }
            renderPosProducts(filtered);
        });
    }

    // عرض المنتجات في شاشة الكاشير
    function renderPosProducts(products) {
        const grid = document.getElementById('posProductsGrid');
        if (!grid) return;

        if (products.length === 0) {
            grid.innerHTML = `<div style="text-align: center; grid-column: 1 / -1; padding: 2rem;">${app.t('no_results')}</div>`;
            return;
        }

        // استخدام تصميم مبسط للمنتجات ليناسب شاشة الكاشير السريعة
        grid.innerHTML = products.map(p => `
            <div onclick="addToPosCart('${p.id}')" style="cursor: pointer; border: 1px solid #ddd; border-radius: 8px; padding: 10px; text-align: center; background: #fff; transition: 0.2s;">
                <img src="${p.image}" style="width: 100%; height: 100px; object-fit: cover; border-radius: 4px; margin-bottom: 10px;">
                <h4 style="margin: 0 0 5px; font-size: 0.9rem;">${app.getLocalized(p.name)}</h4>
                <div style="color: #667eea; font-weight: bold;">${p.price.toFixed(2)} ${app.t('currency')}</div>
                <div style="font-size: 0.8rem; color: #888;">${app.t('stock')} ${p.stock}</div>
            </div>
        `).join('');
    }

    // إضافة منتج لسلة الكاشير
    window.addToPosCart = (id) => {
        const product = app.getProductById(id);
        if (!product) return;

        const existing = posCart.find(item => String(item.id) === String(id));
        if (existing) {
            if (existing.quantity >= product.stock) {
                alert(app.t('alert_no_stock'));
                return;
            }
            existing.quantity++;
        } else {
            if (product.stock <= 0) {
                alert(app.t('alert_no_stock'));
                return;
            }
            posCart.push({...product, quantity: 1 });
        }
        updatePosCartUI();
    };

    window.removeFromPosCart = (index) => {
        posCart.splice(index, 1);
        updatePosCartUI();
    };

    window.updatePosQty = (index, change) => {
        const item = posCart[index];
        const newQty = item.quantity + change;
        if (newQty <= 0) return;
        if (newQty > item.stock) {
            alert(app.t('alert_no_stock'));
            return;
        }
        item.quantity = newQty;
        updatePosCartUI();
    };

    // تحديث واجهة سلة الكاشير وإجمالي الفاتورة
    function updatePosCartUI() {
        const itemsContainer = document.getElementById('posCartItems');
        const totalEl = document.getElementById('posTotal');

        if (!itemsContainer) return;

        if (posCart.length === 0) {
            itemsContainer.innerHTML = `<div style="text-align: center; color: #888; padding: 2rem;">${app.t('pos_empty')}</div>`;
            totalEl.textContent = `0.00 ${app.t('currency')}`;
            totalEl.dataset.total = 0;
            updateChange();
            return;
        }

        let total = 0;
        itemsContainer.innerHTML = posCart.map((item, index) => {
            total += item.price * item.quantity;
            return `
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #eee; padding: 10px 0;">
                <div style="flex: 1;">
                    <div style="font-weight: bold; font-size: 0.9rem;">${app.getLocalized(item.name)}</div>
                    <div style="color: #667eea; font-size: 0.8rem;">${item.price.toFixed(2)} x ${item.quantity} = ${(item.price * item.quantity).toFixed(2)}</div>
                </div>
                <div style="display: flex; align-items: center; gap: 5px;">
                    <button class="btn btn-danger" style="padding: 2px 8px; min-width: auto;" onclick="updatePosQty(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="btn btn-success" style="padding: 2px 8px; min-width: auto;" onclick="updatePosQty(${index}, 1)">+</button>
                    <button class="btn btn-danger" style="padding: 2px 8px; min-width: auto; margin-right: 5px;" onclick="removeFromPosCart(${index})">X</button>
                </div>
            </div>
            `;
        }).join('');

        totalEl.textContent = `${total.toFixed(2)} ${app.t('currency')}`;
        totalEl.dataset.total = total;
        updateChange();
    }

    const paidInput = document.getElementById('posPaidAmount');
    if (paidInput) {
        paidInput.addEventListener('input', updateChange);
    }

    // حساب المبلغ المتبقي (الباقي) للعميل
    function updateChange() {
        const totalEl = document.getElementById('posTotal');
        const changeEl = document.getElementById('posChangeAmount');
        if (!totalEl || !changeEl || !paidInput) return;

        const total = parseFloat(totalEl.dataset.total || 0);
        const paid = parseFloat(paidInput.value || 0);
        const change = paid - total;

        changeEl.textContent = `${Math.max(0, change).toFixed(2)} ${app.t('currency')}`;
    }

    // إتمام الطلب من الكاشير وإصدار الفاتورة
    const checkoutBtn = document.getElementById('posCheckoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (posCart.length === 0) {
                alert(app.t('pos_empty'));
                return;
            }

            const total = parseFloat(document.getElementById('posTotal').dataset.total || 0);

            const order = {
                id: Date.now(),
                items: [...posCart],
                total: total,
                customer: {
                    name: app.t('pos_cash_customer'),
                    email: '-',
                    phone: '-'
                },
                date: new Date().toLocaleString('ar-SA')
            };

            // خصم المنتجات من المخزون
            posCart.forEach(cartItem => {
                const p = app.products.find(prod => prod.id === cartItem.id);
                if (p) p.stock -= cartItem.quantity;
            });

            app.orders.push(order);
            app.saveData();

            posCart = [];
            updatePosCartUI();
            if (paidInput) paidInput.value = '';
            renderPosProducts(app.products);

            // فتح الفاتورة للطباعة في نافذة جديدة
            window.open(`invoice.html?orderId=${order.id}`, '_blank');
        });
    }

    // منطق ماسح الباركود
    const scannerBtn = document.getElementById('startScannerBtn');
    const scannerModal = document.getElementById('scannerModal');
    const scannerClose = document.querySelector('.scanner-close');

    if (scannerBtn) {
        scannerBtn.addEventListener('click', () => {
            scannerModal.style.display = 'block';
            if (!html5QrcodeScanner) {
                html5QrcodeScanner = new Html5QrcodeScanner(
                    "reader", { fps: 10, qrbox: { width: 250, height: 250 } },
                    false
                );
                html5QrcodeScanner.render((decodedText) => {
                    html5QrcodeScanner.clear();
                    html5QrcodeScanner = null;
                    scannerModal.style.display = 'none';

                    const product = app.products.find(p => (p.barcode && p.barcode === decodedText) || p.id.toString() === decodedText);
                    if (product) {
                        addToPosCart(product.id);
                    } else {
                        alert(app.t('pos_barcode_not_found'));
                    }
                }, (error) => {
                    // يتم تجاهل الأخطاء المستمرة أثناء محاولة الكاميرا القراءة
                });
            }
        });
    }

    if (scannerClose) {
        scannerClose.addEventListener('click', () => {
            scannerModal.style.display = 'none';
            if (html5QrcodeScanner) {
                html5QrcodeScanner.clear();
                html5QrcodeScanner = null;
            }
        });
    }
});