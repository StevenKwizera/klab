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
      <a class="navLink navLinkActive" href="home.html">Home</a>
      <a class="navLink" href="index.html">Shop</a>
      <a class="navLink" href="cart.html">Cart <span class="navBadge">${count}</span></a>
      <a class="navLink" href="about.html">About</a>
    </nav>
  </div>

  <div class="pageCard">
    <h1 class="pageTitle">Fresh desserts, made to delight</h1>
    <div class="pageHero">
      <div>
        <p class="pageText">
          Browse our curated dessert menu, build your cart, and confirm your order in seconds.
          Simple, fast, and built with TypeScript.
        </p>

        <div class="ctaRow">
          <a class="linkBtn linkBtnStrong" href="index.html">Shop Desserts</a>
          <a class="linkBtn" href="cart.html">View Cart (${count})</a>
        </div>

        <div class="pageGrid">
          <div class="infoCard">
            <h2 class="infoTitle">Quick add</h2>
            <p class="pageText">Add items and adjust quantity with one click.</p>
          </div>
          <div class="infoCard">
            <h2 class="infoTitle">Saved cart</h2>
            <p class="pageText">Your cart stays saved across pages and refreshes.</p>
          </div>
          <div class="infoCard">
            <h2 class="infoTitle">Order confirmation</h2>
            <p class="pageText">Review your order and confirm with a clean summary.</p>
          </div>
        </div>
      </div>

      <div class="heroMedia" aria-hidden="true">
        <img src="assets/images/image-baklava-desktop.jpg" alt="" loading="lazy" />
      </div>
    </div>
  </div>
</div>
`;
}

render();
window.addEventListener("storage", () => render());
