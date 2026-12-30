const SWEET_SHOP_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbzsnTBh8gI1wkFJrIOj8ObUvV3MtwSYzTUoJ7RSkbllRRgjZ_FDCY8pXDKbeyC8Pwtw/exec';

async function checkSweetShopWebhook() {
  const response = await fetch(SWEET_SHOP_WEBHOOK_URL, { method: 'GET' });
  return response.json();
}

async function logSweetShopSale(payload) {
  const response = await fetch(SWEET_SHOP_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload)
  });
  return response.json();
}

window.SweetShopPOS = {
  webhookUrl: SWEET_SHOP_WEBHOOK_URL,
  checkStatus: checkSweetShopWebhook,
  logSale: logSweetShopSale
};

const POS_MENU_ITEMS = [
  { name: 'Besan Laddu', price: 520, unit: 'kg' },
  { name: 'Kaju Katli', price: 960, unit: 'kg' },
  { name: 'Motichoor Laddu', price: 480, unit: 'kg' },
  { name: 'Gulab Jamun', price: 440, unit: 'kg' },
  { name: 'Badusha', price: 460, unit: 'kg' },
  { name: 'Kalakand', price: 560, unit: 'kg' },
  { name: 'Mixture', price: 320, unit: 'kg' },
  { name: 'Murukku', price: 340, unit: 'kg' },
  { name: 'Samosa', price: 25, unit: 'pcs' },
  { name: 'Mirchi Bajji', price: 30, unit: 'plate' }
];

function injectPosStyles() {
  if (document.getElementById('pos-injected-styles')) return;
  const style = document.createElement('style');
  style.id = 'pos-injected-styles';
  style.textContent = `
    .pos-header-row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 1rem; }
    .pos-status-wrap { display: flex; align-items: center; gap: 0.6rem; flex-wrap: wrap; }
    .pos-badge { display: inline-flex; align-items: center; padding: 0.35rem 0.75rem; border-radius: 999px; font-size: 0.85rem; font-weight: 600; border: 1px solid var(--border-light, #DCE6E0); background: #fff; color: var(--text-muted, #4F5B55); }
    .pos-badge-ok { background: #E7F6EE; color: #0E4D3A; border-color: #B7E1C9; }
    .pos-badge-err { background: #FDECEC; color: #991B1B; border-color: #F5C2C2; }
    .pos-btn-sm { padding: 0.4rem 0.85rem; font-size: 0.85rem; }
    .pos-grid { display: grid; grid-template-columns: 1fr 1.15fr; gap: 1.5rem; align-items: start; }
    @media (max-width: 860px) { .pos-grid { grid-template-columns: 1fr; } }
    .pos-card h3 { margin-bottom: 0.4rem; }
    .pos-helper { font-size: 0.9rem; color: var(--text-muted, #4F5B55); margin-bottom: 0.9rem; }
    .pos-quick-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 0.5rem; margin-bottom: 1.1rem; }
    .pos-quick-btn { display: flex; flex-direction: column; align-items: flex-start; gap: 0.15rem; padding: 0.55rem 0.7rem; border: 1px solid var(--border-light, #DCE6E0); border-radius: 8px; background: var(--bg-alt, #F7FAF8); color: var(--text-primary, #1E1E1E); font-size: 0.88rem; font-weight: 600; cursor: pointer; text-align: left; transition: border-color 0.15s, background 0.15s; }
    .pos-quick-btn:hover { border-color: var(--accent, #0E4D3A); background: #EDF5F0; }
    .pos-quick-btn span { font-size: 0.78rem; font-weight: 500; color: var(--text-muted, #4F5B55); }
    .pos-form { display: flex; flex-direction: column; gap: 0.8rem; }
    .pos-field { display: flex; flex-direction: column; gap: 0.3rem; }
    .pos-field label { font-size: 0.82rem; font-weight: 600; color: var(--text-muted, #4F5B55); }
    .pos-field input, .pos-field select { padding: 0.55rem 0.7rem; border: 1px solid var(--border-light, #DCE6E0); border-radius: 6px; font-size: 0.95rem; background: #fff; color: var(--text-primary, #1E1E1E); width: 100%; box-sizing: border-box; }
    .pos-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
    .pos-row-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0.65rem; }
    @media (max-width: 540px) { .pos-row-2, .pos-row-3 { grid-template-columns: 1fr; } }
    .pos-full-btn { width: 100%; }
    .pos-table-wrap { overflow-x: auto; margin: 0.75rem 0; border: 1px solid var(--border-light, #DCE6E0); border-radius: 8px; }
    .pos-table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
    .pos-table th, .pos-table td { padding: 0.55rem 0.65rem; border-bottom: 1px solid var(--border-light, #DCE6E0); text-align: left; }
    .pos-table th { background: var(--bg-alt, #F7FAF8); font-weight: 600; color: var(--text-muted, #4F5B55); }
    .pos-empty { text-align: center; color: var(--text-muted, #4F5B55); padding: 0.9rem; font-size: 0.9rem; }
    .pos-qty-ctrl { display: inline-flex; align-items: center; gap: 0.35rem; }
    .pos-icon-btn { border: 1px solid var(--border-light, #DCE6E0); background: #fff; border-radius: 4px; width: 24px; height: 24px; cursor: pointer; font-weight: 700; line-height: 1; }
    .pos-icon-btn:hover { background: var(--bg-alt, #F7FAF8); }
    .pos-totals { display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 0.25rem; border-top: 2px solid var(--border-light, #DCE6E0); margin-bottom: 0.75rem; font-size: 1rem; }
    .pos-grand strong { font-size: 1.2rem; color: var(--accent, #0E4D3A); }
    .pos-actions-row { display: flex; gap: 0.65rem; flex-wrap: wrap; }
    .pos-actions-row .btn-primary { flex: 1; }
    .pos-feedback { margin-top: 0.8rem; padding: 0.65rem 0.85rem; border-radius: 6px; font-size: 0.9rem; display: none; }
    .pos-feedback.show { display: block; }
    .pos-feedback.ok { background: #E7F6EE; color: #0E4D3A; border: 1px solid #B7E1C9; }
    .pos-feedback.err { background: #FDECEC; color: #991B1B; border: 1px solid #F5C2C2; }
    .pos-feedback.info { background: #EEF4FF; color: #1E40AF; border: 1px solid #C7D9FE; }
    .pos-recent { margin-top: 1.1rem; padding-top: 0.9rem; border-top: 1px solid var(--border-light, #DCE6E0); }
    .pos-recent h4 { font-size: 0.92rem; margin-bottom: 0.45rem; color: var(--text-muted, #4F5B55); }
    .pos-recent-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.35rem; font-size: 0.85rem; }
    .pos-recent-list li { padding: 0.4rem 0.6rem; background: var(--bg-alt, #F7FAF8); border-radius: 6px; border: 1px solid var(--border-light, #DCE6E0); }
  `;
  document.head.appendChild(style);
}

function buildPosSection() {
  const nav = document.querySelector('.main-nav');
  if (nav && !nav.querySelector('a[href="#pos"]')) {
    const navLink = document.createElement('a');
    navLink.href = '#pos';
    navLink.textContent = 'POS Checkout';
    nav.appendChild(navLink);
  }

  const heroActions = document.querySelector('.hero-actions');
  if (heroActions && !heroActions.querySelector('a[href="#pos"]')) {
    const heroBtn = document.createElement('a');
    heroBtn.href = '#pos';
    heroBtn.className = 'btn btn-outline';
    heroBtn.textContent = 'POS Checkout';
    heroActions.appendChild(heroBtn);
  }

  if (document.getElementById('pos')) return;
  const main = document.querySelector('main');
  if (!main) return;

  const quickButtonsHtml = POS_MENU_ITEMS.map(
    (item) =>
      `<button type="button" class="pos-quick-btn" data-name="${item.name}" data-price="${item.price}" data-unit="${item.unit}">${item.name} <span>₹${item.price}/${item.unit}</span></button>`
  ).join('');

  const section = document.createElement('section');
  section.id = 'pos';
  section.className = 'section section-alt';
  section.innerHTML = `
    <div class="container">
      <div class="section-header pos-header-row">
        <div>
          <p class="eyebrow">Counter Billing</p>
          <h2>Sweet Shop POS Checkout</h2>
        </div>
        <div class="pos-status-wrap">
          <span id="pos-status-badge" class="pos-badge">Webhook: Checking…</span>
          <button type="button" id="pos-check-btn" class="btn btn-outline pos-btn-sm">Check Status</button>
        </div>
      </div>

      <div class="pos-grid">
        <div class="card pos-card">
          <h3>Add Items to Bill</h3>
          <p class="pos-helper">Tap a specialty to pre-fill, or enter any custom item below.</p>
          <div class="pos-quick-grid" id="pos-quick-grid">${quickButtonsHtml}</div>

          <form id="pos-add-form" class="pos-form">
            <div class="pos-field">
              <label for="pos-item-name">Item Name</label>
              <input type="text" id="pos-item-name" placeholder="e.g. Kaju Katli" required />
            </div>
            <div class="pos-row-3">
              <div class="pos-field">
                <label for="pos-item-price">Price (₹)</label>
                <input type="number" id="pos-item-price" min="1" step="1" placeholder="500" required />
              </div>
              <div class="pos-field">
                <label for="pos-item-qty">Qty</label>
                <input type="number" id="pos-item-qty" min="0.25" step="0.25" value="1" required />
              </div>
              <div class="pos-field">
                <label for="pos-item-unit">Unit</label>
                <select id="pos-item-unit">
                  <option value="kg">kg</option>
                  <option value="box">box</option>
                  <option value="pcs">pcs</option>
                  <option value="plate">plate</option>
                </select>
              </div>
            </div>
            <button type="submit" class="btn btn-primary pos-full-btn">Add to Bill</button>
          </form>
        </div>

        <div class="card pos-card">
          <h3>Current Order &amp; Checkout</h3>
          <div class="pos-table-wrap">
            <table class="pos-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Rate</th>
                  <th>Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody id="pos-cart-body">
                <tr><td colspan="5" class="pos-empty">No items added yet.</td></tr>
              </tbody>
            </table>
          </div>

          <div class="pos-totals">
            <span>Items: <strong id="pos-total-items">0</strong></span>
            <span class="pos-grand">Grand Total: <strong id="pos-grand-total">₹0.00</strong></span>
          </div>

          <form id="pos-checkout-form" class="pos-form">
            <div class="pos-row-2">
              <div class="pos-field">
                <label for="pos-customer-name">Customer Name</label>
                <input type="text" id="pos-customer-name" placeholder="Walk-in Customer" />
              </div>
              <div class="pos-field">
                <label for="pos-customer-phone">Phone (Optional)</label>
                <input type="tel" id="pos-customer-phone" placeholder="10-digit mobile" />
              </div>
            </div>
            <div class="pos-row-2">
              <div class="pos-field">
                <label for="pos-payment-method">Payment Method</label>
                <select id="pos-payment-method">
                  <option value="Cash">Cash</option>
                  <option value="UPI">UPI</option>
                  <option value="Card">Card</option>
                </select>
              </div>
              <div class="pos-field">
                <label for="pos-notes">Order Notes</label>
                <input type="text" id="pos-notes" placeholder="e.g. Gift box packing" />
              </div>
            </div>
            <div class="pos-actions-row">
              <button type="submit" id="pos-submit-btn" class="btn btn-primary">Complete Sale &amp; Log to Sheet</button>
              <button type="button" id="pos-clear-btn" class="btn btn-outline">Clear</button>
            </div>
          </form>

          <div id="pos-feedback" class="pos-feedback" role="status" aria-live="polite"></div>

          <div class="pos-recent">
            <h4>Recent Sales (This Session)</h4>
            <ul id="pos-recent-list" class="pos-recent-list">
              <li class="pos-empty">No sales logged in this session yet.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `;
  main.appendChild(section);
}

function initPosController() {
  const cart = [];
  const recentSales = [];

  const statusBadge = document.getElementById('pos-status-badge');
  const checkBtn = document.getElementById('pos-check-btn');
  const quickGrid = document.getElementById('pos-quick-grid');
  const addForm = document.getElementById('pos-add-form');
  const itemNameInput = document.getElementById('pos-item-name');
  const itemPriceInput = document.getElementById('pos-item-price');
  const itemQtyInput = document.getElementById('pos-item-qty');
  const itemUnitSelect = document.getElementById('pos-item-unit');
  const cartBody = document.getElementById('pos-cart-body');
  const totalItemsEl = document.getElementById('pos-total-items');
  const grandTotalEl = document.getElementById('pos-grand-total');
  const checkoutForm = document.getElementById('pos-checkout-form');
  const customerNameInput = document.getElementById('pos-customer-name');
  const customerPhoneInput = document.getElementById('pos-customer-phone');
  const paymentSelect = document.getElementById('pos-payment-method');
  const notesInput = document.getElementById('pos-notes');
  const submitBtn = document.getElementById('pos-submit-btn');
  const clearBtn = document.getElementById('pos-clear-btn');
  const feedbackEl = document.getElementById('pos-feedback');
  const recentListEl = document.getElementById('pos-recent-list');

  function setFeedback(type, message) {
    feedbackEl.className = `pos-feedback show ${type}`;
    feedbackEl.textContent = message;
  }

  function renderCart() {
    if (cart.length === 0) {
      cartBody.innerHTML = '<tr><td colspan="5" class="pos-empty">No items added yet.</td></tr>';
      totalItemsEl.textContent = '0';
      grandTotalEl.textContent = '₹0.00';
      return;
    }

    let totalQty = 0;
    let grandTotal = 0;

    cartBody.innerHTML = cart
      .map((item, idx) => {
        const lineTotal = item.qty * item.price;
        totalQty += item.qty;
        grandTotal += lineTotal;
        return `
          <tr>
            <td><strong>${item.name}</strong><br /><small>${item.unit}</small></td>
            <td>
              <span class="pos-qty-ctrl">
                <button type="button" class="pos-icon-btn" data-action="dec" data-idx="${idx}" aria-label="Decrease quantity">-</button>
                <span>${item.qty}</span>
                <button type="button" class="pos-icon-btn" data-action="inc" data-idx="${idx}" aria-label="Increase quantity">+</button>
              </span>
            </td>
            <td>₹${item.price}</td>
            <td>₹${lineTotal.toFixed(2)}</td>
            <td><button type="button" class="pos-icon-btn" data-action="remove" data-idx="${idx}" aria-label="Remove item">&times;</button></td>
          </tr>
        `;
      })
      .join('');

    totalItemsEl.textContent = Number(totalQty.toFixed(2));
    grandTotalEl.textContent = `₹${grandTotal.toFixed(2)}`;
  }

  function renderRecentSales() {
    if (recentSales.length === 0) {
      recentListEl.innerHTML = '<li class="pos-empty">No sales logged in this session yet.</li>';
      return;
    }
    recentListEl.innerHTML = recentSales
      .map(
        (sale) =>
          `<li><strong>${sale.orderId}</strong> • ${sale.customerName} • ₹${sale.totalAmount.toFixed(2)} (${sale.paymentMethod})</li>`
      )
      .join('');
  }

  async function refreshWebhookStatus() {
    statusBadge.className = 'pos-badge';
    statusBadge.textContent = 'Webhook: Checking…';
    try {
      const res = await checkSweetShopWebhook();
      statusBadge.className = 'pos-badge pos-badge-ok';
      statusBadge.textContent = res && res.status ? `Webhook: ${res.status}` : 'Webhook: Connected';
    } catch (err) {
      statusBadge.className = 'pos-badge pos-badge-err';
      statusBadge.textContent = 'Webhook: Unavailable';
    }
  }

  quickGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.pos-quick-btn');
    if (!btn) return;
    itemNameInput.value = btn.dataset.name || '';
    itemPriceInput.value = btn.dataset.price || '';
    itemUnitSelect.value = btn.dataset.unit || 'kg';
    itemQtyInput.value = '1';
    itemQtyInput.focus();
  });

  addForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = itemNameInput.value.trim();
    const price = parseFloat(itemPriceInput.value);
    const qty = parseFloat(itemQtyInput.value);
    const unit = itemUnitSelect.value;

    if (!name || Number.isNaN(price) || price <= 0 || Number.isNaN(qty) || qty <= 0) {
      setFeedback('err', 'Please enter a valid item name, price, and quantity.');
      return;
    }

    const existing = cart.find((i) => i.name.toLowerCase() === name.toLowerCase() && i.unit === unit && i.price === price);
    if (existing) {
      existing.qty = Number((existing.qty + qty).toFixed(2));
    } else {
      cart.push({ name, price, qty, unit });
    }

    renderCart();
    addForm.reset();
    itemQtyInput.value = '1';
    feedbackEl.className = 'pos-feedback';
  });

  cartBody.addEventListener('click', (e) => {
    const btn = e.target.closest('.pos-icon-btn');
    if (!btn) return;
    const idx = Number(btn.dataset.idx);
    const action = btn.dataset.action;
    const item = cart[idx];
    if (!item) return;

    if (action === 'inc') {
      item.qty = Number((item.qty + (item.unit === 'kg' ? 0.5 : 1)).toFixed(2));
    } else if (action === 'dec') {
      const step = item.unit === 'kg' ? 0.5 : 1;
      if (item.qty - step <= 0) {
        cart.splice(idx, 1);
      } else {
        item.qty = Number((item.qty - step).toFixed(2));
      }
    } else if (action === 'remove') {
      cart.splice(idx, 1);
    }
    renderCart();
  });

  clearBtn.addEventListener('click', () => {
    cart.length = 0;
    renderCart();
    feedbackEl.className = 'pos-feedback';
  });

  checkBtn.addEventListener('click', refreshWebhookStatus);

  checkoutForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      setFeedback('err', 'Add at least one item to the bill before completing the sale.');
      return;
    }

    const totalItems = Number(cart.reduce((sum, i) => sum + i.qty, 0).toFixed(2));
    const totalAmount = Number(cart.reduce((sum, i) => sum + i.qty * i.price, 0).toFixed(2));
    const orderId = `BSH-${Date.now()}`;
    const customerName = customerNameInput.value.trim() || 'Walk-in Customer';
    const customerPhone = customerPhoneInput.value.trim();
    const paymentMethod = paymentSelect.value || 'Cash';
    const notes = notesInput.value.trim();

    const payload = {
      branch: 'Bhagyodaya Sweet House',
      city: 'Huzurabad',
      orderId,
      timestamp: new Date().toISOString(),
      customerName,
      customerPhone,
      paymentMethod,
      items: cart.map((item) => ({
        name: item.name,
        qty: item.qty,
        unit: item.unit,
        price: item.price,
        total: Number((item.qty * item.price).toFixed(2))
      })),
      itemsSummary: cart.map((i) => `${i.name} (${i.qty} ${i.unit})`).join(', '),
      totalItems,
      totalAmount,
      notes
    };

    submitBtn.disabled = true;
    submitBtn.textContent = 'Logging Sale…';
    setFeedback('info', 'Sending sale to Google Sheets webhook…');

    try {
      const result = await logSweetShopSale(payload);
      if (result && result.status === 'error') {
        throw new Error(result.message || 'Webhook returned an error');
      }
      setFeedback('ok', `Sale ${orderId} (₹${totalAmount.toFixed(2)}) logged successfully.`);
      recentSales.unshift({ orderId, customerName, totalAmount, paymentMethod });
      if (recentSales.length > 5) recentSales.pop();
      renderRecentSales();
      cart.length = 0;
      renderCart();
      checkoutForm.reset();
    } catch (err) {
      setFeedback('err', `Failed to log sale: ${err.message || 'Network error'}. Please try again.`);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Complete Sale & Log to Sheet';
    }
  });

  refreshWebhookStatus();
}

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  injectPosStyles();
  buildPosSection();
  initPosController();

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId && targetId.length > 1) {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
});
