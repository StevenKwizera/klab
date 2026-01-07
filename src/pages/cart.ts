import { PRODUCTS } from "../products";
import { formatMoneyFromCents } from "../money";
import type { ProductId } from "../types";
import {
    CartState,
    addOne,
    cartItemCount,
    cartLines,
    cartTotalCents,
    clearCart,
    decOne,
    removeLine,
    loadCart,
    persistCart
} from "../cartStore";
import { escapeHtml, requireElement } from "../ui";

type PageState = {
    cart: CartState;
    modalOpen: boolean;
};

const root = requireElement<HTMLElement>("#app");

function money(cents: number): string {
    return formatMoneyFromCents(cents);
}

function render(state: PageState): void {
    const lines = cartLines(state.cart);
    const count = cartItemCount(state.cart);
    const total = cartTotalCents(state.cart);

    const cartBodyHtml =
        lines.length === 0
            ? `
<div class="empty">
  <img src="assets/images/illustration-empty-cart.svg" alt="" aria-hidden="true" />
  <div>Your added items will appear here</div>
  <a class="linkBtn" href="index.html">Back to Shop</a>
</div>`
            : `
<div class="cartLines">
  ${lines
                .map((l) => {
                    return `
<div class="cartLine">
  <div>
    <p class="cartLineName">${escapeHtml(l.product.name)}</p>
    <div class="cartLineMeta">
      <button class="iconBtn" type="button" data-action="dec" data-id="${l.product.id}" aria-label="Decrease quantity">
        <img src="assets/images/icon-decrement-quantity.svg" alt="" aria-hidden="true" />
      </button>
      <span><strong>${l.qty}x</strong></span>
      <button class="iconBtn" type="button" data-action="inc" data-id="${l.product.id}" aria-label="Increase quantity">
        <img src="assets/images/icon-increment-quantity.svg" alt="" aria-hidden="true" />
      </button>
      <span>${money(l.product.priceCents)}</span>
      <span><strong>${money(l.lineTotalCents)}</strong></span>
    </div>
  </div>
  <button class="removeBtn" type="button" data-action="remove" data-id="${l.product.id}" aria-label="Remove item">
    <img src="assets/images/icon-remove-item.svg" alt="" aria-hidden="true" />
  </button>
</div>`;
                })
                .join("")}
</div>
<div class="summary">
  <div class="summaryRow">
    <div class="totalLabel">Order Total</div>
    <div class="totalValue">${money(total)}</div>
  </div>
  <div class="carbon">
    <img src="assets/images/icon-carbon-neutral.svg" alt="" aria-hidden="true" />
    This is a <strong>carbon-neutral</strong> delivery
  </div>
  <button class="confirmBtn" type="button" data-action="confirm">
    Confirm Order
  </button>
  <a class="ghostLink" href="index.html">Continue shopping</a>
</div>`;

    const modalLinesHtml =
        lines.length === 0
            ? ""
            : lines
                .map((l) => {
                    return `
<div class="orderItem">
  <img src="${l.product.images.thumbnail}" alt="" aria-hidden="true" />
  <div>
    <p class="orderItemName">${escapeHtml(l.product.name)}</p>
    <div class="orderItemMeta">
      <span><strong>${l.qty}x</strong></span>
      <span>${money(l.product.priceCents)}</span>
    </div>
  </div>
  <div><strong>${money(l.lineTotalCents)}</strong></div>
</div>`;
                })
                .join("");

    root.innerHTML = `
<div class="container">
  <div class="topbar">
    <div class="brand">
      <a class="brandLink" href="home.html">Dessert Shop</a>
    </div>
    <nav class="nav">
      <a class="navLink" href="home.html">Home</a>
      <a class="navLink" href="index.html">Shop</a>
      <a class="navLink navLinkActive" href="cart.html">Cart <span class="navBadge">${count}</span></a>
      <a class="navLink" href="about.html">About</a>
    </nav>
  </div>

  <div class="header">
    <h1>Your Cart</h1>
    <div class="hint">Review items and checkout</div>
  </div>

  <div class="pageSingle">
    <section class="cart" aria-label="Shopping cart">
      <div class="cartTitleRow">
        <h2 class="cartTitle">Items</h2>
        <div class="badge" aria-label="Items in cart">${count}</div>
      </div>
      ${cartBodyHtml}
    </section>
  </div>
</div>

<div class="modalOverlay" data-open="${state.modalOpen ? "true" : "false"}" role="dialog" aria-modal="true" aria-label="Order confirmation">
  <div class="modal">
    <div class="modalHeader">
      <img src="assets/images/icon-order-confirmed.svg" alt="" aria-hidden="true" />
      <div>
        <h2>Order Confirmed</h2>
        <p>We hope you enjoy your food!</p>
      </div>
    </div>

    <div class="orderList">${modalLinesHtml}</div>

    <div class="modalFooter">
      <div class="summaryRow">
        <div class="totalLabel">Order Total</div>
        <div class="totalValue">${money(total)}</div>
      </div>
      <button class="startNewBtn" type="button" data-action="new">Start New Order</button>
    </div>
  </div>
</div>
`;
}

let state: PageState = { cart: loadCart(), modalOpen: false };
render(state);

function setState(next: PageState): void {
    state = next;
    persistCart(state.cart);
    render(state);
}

function closeModal(): void {
    setState({ ...state, modalOpen: false });
}

function openModal(): void {
    if (cartItemCount(state.cart) === 0) return;
    setState({ ...state, modalOpen: true });
}

root.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    const btn = target.closest<HTMLButtonElement>("button[data-action]");
    if (!btn) return;

    const action = btn.dataset.action;

    if (action === "confirm") {
        openModal();
        return;
    }

    if (action === "new") {
        setState({ cart: clearCart(), modalOpen: false });
        return;
    }

    const id = btn.dataset.id;
    if (!action || !id) return;

    if (!PRODUCTS.some((p) => p.id === id)) return;
    const pid = id as ProductId;

    if (action === "inc") {
        setState({ ...state, cart: addOne(state.cart, pid) });
        return;
    }

    if (action === "dec") {
        setState({ ...state, cart: decOne(state.cart, pid) });
        return;
    }

    if (action === "remove") {
        setState({ ...state, cart: removeLine(state.cart, pid) });
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.modalOpen) {
        closeModal();
    }
});

document.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    const overlay = target.closest<HTMLElement>(".modalOverlay");
    if (!overlay) return;

    const clickedInsideModal = Boolean(target.closest(".modal"));
    if (!clickedInsideModal && state.modalOpen) {
        closeModal();
    }
});

window.addEventListener("storage", (e) => {
    if (e.key) {
        state = { ...state, cart: loadCart() };
        render(state);
    }
});
