function renderNavActions() {
  const nav = document.getElementById('nav-actions');
  if (!nav) return;
  let user = null;
  try { user = JSON.parse(localStorage.getItem('sw_user')); } catch (e) { }
  const cartBtn = `<a href="cart.html" class="cart-wrap text-decoration-none"><i class="fa-solid fa-shopping-bag"></i><span id="cart-badge">0</span></a>`;
  nav.innerHTML = user
    ? `${cartBtn}<button class="btn-enter" onclick="doLogout()">Chiqish</button>`
    : `${cartBtn}<button class="btn-enter" onclick="location.href='signin.html'">Kirish</button>`;
  updateCartBadge();
}

function doLogout() {
  localStorage.removeItem('sw_user');
  location.reload();
}

document.addEventListener('DOMContentLoaded', renderNavActions);
