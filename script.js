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

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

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
