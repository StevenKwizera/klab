import { cartItemCount, loadCart } from "../cartStore";
import { requireElement } from "../ui";

const root = requireElement<HTMLElement>("#app");

function render(): void {
    const count = cartItemCount(loadCart());

    root.innerHTML = `
<div class="container">
  <div class="topbar">
    <div class="brand">
      <a class="brandLink" href="home.html">Dessert Shop</a>
    </div>
    <nav class="nav">
      <a class="navLink" href="home.html">Home</a>
      <a class="navLink" href="index.html">Shop</a>
      <a class="navLink" href="cart.html">Cart <span class="navBadge">${count}</span></a>
      <a class="navLink navLinkActive" href="about.html">About</a>
    </nav>
  </div>

  <div class="pageCard">
    <h1 class="pageTitle">About Us</h1>
    <div class="pageHero">
      <div>
        <p class="pageText">
          Welcome to Dessert Shop — a tiny, cozy place on the web where you can browse desserts,
          build your cart, and confirm an order.
        </p>
        <p class="pageText">
          This project was built with <strong>TypeScript</strong>, <strong>HTML</strong>, and <strong>CSS</strong>
          to practice type safety, DOM updates, and clean state management without frameworks.
        </p>

        <div class="ctaRow">
          <a class="linkBtn linkBtnStrong" href="index.html">Start Shopping</a>
          <a class="linkBtn" href="cart.html">Go to Cart (${count})</a>
        </div>
      </div>

      <div class="heroMedia" aria-hidden="true">
        <img src="assets/images/image-cake-desktop.jpg" alt="" loading="lazy" />
      </div>
    </div>

    <div class="pageGrid">
      <div class="infoCard">
        <h2 class="infoTitle">Our mission</h2>
        <p class="pageText">Make dessert ordering feel simple, fast, and delightful.</p>
      </div>
      <div class="infoCard">
        <h2 class="infoTitle">What we offer</h2>
        <p class="pageText">Hand-picked desserts, clear pricing, and smooth cart controls.</p>
      </div>
      <div class="infoCard">
        <h2 class="infoTitle">Built with care</h2>
        <p class="pageText">Strict TypeScript types and predictable state persisted in localStorage.</p>
      </div>
    </div>

    <p class="pageText">
      Tip: Your cart stays saved between pages and refreshes.
    </p>
  </div>
</div>
`;
}

render();
window.addEventListener("storage", (e) => {
    if (e.key) render();
});
