document.addEventListener('DOMContentLoaded', async() => {
            await app.loadData();

            const form = document.getElementById('trackOrdersForm');
            const input = document.getElementById('customerLookupInput');
            const container = document.getElementById('customerOrdersContainer');
            const list = document.getElementById('customerOrdersList');

            if (form) {
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const query = input.value.trim().toLowerCase();

                    if (!query) return;

                    // فلترة الطلبات للبحث عن طلبات تطابق الإيميل أو رقم الهاتف المدخل
                    const customerOrders = app.orders.filter(order => {
                        const emailMatch = order.customer && order.customer.email && order.customer.email.toLowerCase() === query;
                        const phoneMatch = order.customer && order.customer.phone && order.customer.phone.includes(query);
                        return emailMatch || phoneMatch;
                    });

                    renderOrders(customerOrders);
                });
            }

            function renderOrders(orders) {
                container.style.display = 'block';

                if (orders.length === 0) {
                    list.innerHTML = `<div style="text-align: center; padding: 3rem; background: var(--bg-card); border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); color: var(--text-color);">${app.t('no_orders_found')}</div>`;
                    return;
                }

                // عرض الطلبات بدءاً من الأحدث
                const sortedOrders = [...orders].reverse();

                list.innerHTML = sortedOrders.map(order => `
            <div style="background: var(--bg-card); border-radius: 12px; padding: 1.5rem; box-shadow: 0 4px 6px rgba(0,0,0,0.05); color: var(--text-color);">
                <div style="display: flex; justify-content: space-between; border-bottom: 1px solid #eee; padding-bottom: 1rem; margin-bottom: 1rem; flex-wrap: wrap; gap: 1rem;">
                    <div>
                        <div style="color: #888; font-size: 0.9rem;">${app.t('order_no')}</div>
                        <div style="font-weight: bold; font-size: 1.1rem;">#${order.id}</div>
                    </div>
                    <div>
                        <div style="color: #888; font-size: 0.9rem;">${app.t('date')}</div>
                        <div style="font-weight: bold;">${order.date}</div>
                    </div>
                    <div>
                        <div style="color: #888; font-size: 0.9rem;">${app.t('total')}</div>
                        <div style="font-weight: bold; color: #667eea; font-size: 1.1rem;">${order.total.toFixed(2)} ${app.t('currency')}</div>
                    </div>
                    <div>
                        <div style="color: #888; font-size: 0.9rem;">${app.t('order_status')}</div>
                        <div><span style="background: #2ed573; color: white; padding: 4px 12px; border-radius: 12px; font-size: 0.85rem;">${app.t('status_completed')}</span></div>
                    </div>
                </div>
                <div>
                    <div style="font-weight: bold; margin-bottom: 0.8rem;">${app.t('details')}:</div>
                    <ul style="list-style: none; padding: 0; margin: 0; font-size: 0.95rem;">
                        ${order.items.map(item => `
                            <li style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px dashed #eee;">
                                <span><span style="color:#667eea; font-weight:bold;">${item.quantity}x</span> ${app.getLocalized(item.name)}</span>
                                <span>${(item.price * item.quantity).toFixed(2)} ${app.t('currency')}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>
        `).join('');
    }
});