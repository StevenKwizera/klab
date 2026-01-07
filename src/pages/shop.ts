import { PRODUCTS } from "../products";
import { formatMoneyFromCents } from "../money";
import type { Product, ProductId } from "../types";
import {
    CartState,
    addOne,
    cartItemCount,
    cartTotalCents,
    decOne,
    getCartQty,
    loadCart,
    persistCart
} from "../cartStore";
import { escapeHtml, requireElement } from "../ui";

type PageState = {
    cart: CartState;
};

const root = requireElement<HTMLElement>("#app");

function money(cents: number): string {
    return formatMoneyFromCents(cents);
}

function productImagePicture(p: Product): string {
    return `
<picture>
  <source media="(min-width: 980px)" srcset="${p.images.desktop}" />
  <source media="(min-width: 720px)" srcset="${p.images.tablet}" />
  <img src="${p.images.mobile}" alt="${escapeHtml(p.imageAlt)}" loading="lazy" />
</picture>`;
}

function render(state: PageState): void {
    const count = cartItemCount(state.cart);
    const total = cartTotalCents(state.cart);

    const productsHtml = PRODUCTS.map((p) => {
        const qty = getCartQty(state.cart, p.id);

        const actionsHtml =
            qty === 0
                ? `
<div class="actions">
  <button class="primaryBtn" type="button" data-action="add" data-id="${p.id}">
    <img src="assets/images/icon-add-to-cart.svg" alt="" aria-hidden="true" />
    Add to Cart
  </button>
</div>`
                : `
<div class="actions">
  <div class="qtyPill" role="group" aria-label="Quantity controls">
    <button class="iconBtn" type="button" data-action="dec" data-id="${p.id}" aria-label="Decrease quantity">
      <img src="assets/images/icon-decrement-quantity.svg" alt="" aria-hidden="true" />
    </button>
    <div class="qtyText" aria-live="polite">${qty}</div>
    <button class="iconBtn" type="button" data-action="inc" data-id="${p.id}" aria-label="Increase quantity">
      <img src="assets/images/icon-increment-quantity.svg" alt="" aria-hidden="true" />
    </button>
  </div>
</div>`;

        return `
<div class="card">
  <div class="cardMedia">${productImagePicture(p)}</div>
  <div class="cardBody">
    <div class="category">${escapeHtml(p.category)}</div>
    <h3 class="name">${escapeHtml(p.name)}</h3>
    <div class="price">${money(p.priceCents)}</div>
    ${actionsHtml}
  </div>
</div>`;
    }).join("");

    const cartHtml =
        count === 0
            ? `
<div class="empty">
  <img src="assets/images/illustration-empty-cart.svg" alt="" aria-hidden="true" />
  <div>Your added items will appear here</div>
</div>`
            : `
<div class="summary">
  <div class="summaryRow">
    <div class="totalLabel">Current Total</div>
    <div class="totalValue">${money(total)}</div>
  </div>
  <a class="linkBtn" href="cart.html">Go to Cart</a>
</div>`;

    root.innerHTML = `
<div class="container">
  <div class="topbar">
    <div class="brand">
      <a class="brandLink" href="home.html">Dessert Shop</a>
    </div>
    <nav class="nav">
      <a class="navLink" href="home.html">Home</a>
      <a class="navLink navLinkActive" href="index.html">Shop</a>
      <a class="navLink" href="cart.html">Cart <span class="navBadge">${count}</span></a>
      <a class="navLink" href="about.html">About</a>
    </nav>
  </div>

  <div class="header">
    <h1>Desserts</h1>
    <div class="hint">Browse and add to cart</div>
  </div>

  <div class="layout">
    <div>
      <div class="grid" aria-label="Dessert products">${productsHtml}</div>
    </div>

    <aside class="cart" aria-label="Cart summary">
      <div class="cartTitleRow">
        <h2 class="cartTitle">Cart</h2>
        <div class="badge" aria-label="Items in cart">${count}</div>
      </div>
      ${cartHtml}
    </aside>
  </div>
</div>
`;
}

let state: PageState = { cart: loadCart() };
render(state);

function setCart(next: CartState): void {
    state = { cart: next };
    persistCart(state.cart);
    render(state);
}

root.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    const btn = target.closest<HTMLButtonElement>("button[data-action]");
    if (!btn) return;

    const action = btn.dataset.action;
    const id = btn.dataset.id;
    if (!action || !id) return;

    if (!PRODUCTS.some((p) => p.id === id)) return;
    const pid = id as ProductId;

    if (action === "add" || action === "inc") {
        setCart(addOne(state.cart, pid));
        return;
    }

    if (action === "dec") {
        setCart(decOne(state.cart, pid));
    }
});

window.addEventListener("storage", (e) => {
    if (e.key) {
        state = { cart: loadCart() };
        render(state);
    }
});
