import { PRODUCTS } from "./products";
import type { Product, ProductId } from "./types";

export type CartState = ReadonlyMap<ProductId, number>;

export const STORAGE_KEY = "dessert_shop_cart_v1";

export function loadCart(): Map<ProductId, number> {
    const value = localStorage.getItem(STORAGE_KEY);
    if (!value) return new Map();

    try {
        const parsed: unknown = JSON.parse(value);
        if (typeof parsed !== "object" || parsed === null) return new Map();

        const entries = Object.entries(parsed as Record<string, unknown>);
        const map = new Map<ProductId, number>();

        for (const [key, qty] of entries) {
            const product = PRODUCTS.find((p) => p.id === key);
            if (!product) continue;
            if (typeof qty !== "number" || !Number.isFinite(qty) || qty <= 0) continue;
            map.set(product.id, Math.floor(qty));
        }

        return map;
    } catch {
        return new Map();
    }
}

export function persistCart(cart: CartState): void {
    const obj: Record<string, number> = {};
    for (const [id, qty] of cart.entries()) {
        obj[id] = qty;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
}

export function getCartQty(cart: CartState, id: ProductId): number {
    return cart.get(id) ?? 0;
}

export function addOne(cart: CartState, id: ProductId): CartState {
    const next = new Map(cart);
    const current = getCartQty(cart, id);
    next.set(id, current + 1);
    return next;
}

export function decOne(cart: CartState, id: ProductId): CartState {
    const next = new Map(cart);
    const current = getCartQty(cart, id);
    if (current <= 1) {
        next.delete(id);
        return next;
    }
    next.set(id, current - 1);
    return next;
}

export function removeLine(cart: CartState, id: ProductId): CartState {
    const next = new Map(cart);
    next.delete(id);
    return next;
}

export function clearCart(): CartState {
    return new Map();
}

export function cartItemCount(cart: CartState): number {
    let count = 0;
    for (const qty of cart.values()) count += qty;
    return count;
}

export function getProductById(id: ProductId): Product {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) {
        throw new Error(`Unknown product id: ${id}`);
    }
    return product;
}

export function cartLines(cart: CartState): readonly { product: Product; qty: number; lineTotalCents: number }[] {
    const lines: { product: Product; qty: number; lineTotalCents: number }[] = [];
    for (const [id, qty] of cart.entries()) {
        const product = getProductById(id);
        lines.push({ product, qty, lineTotalCents: qty * product.priceCents });
    }
    lines.sort((a, b) => a.product.name.localeCompare(b.product.name));
    return lines;
}

export function cartTotalCents(cart: CartState): number {
    return cartLines(cart).reduce((sum, l) => sum + l.lineTotalCents, 0);
}
