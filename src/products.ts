import type { Product } from "./types";

export const PRODUCTS: readonly Product[] = [
    {
        id: "waffle",
        category: "Waffle",
        name: "Waffle with Berries",
        priceCents: 650,
        images: {
            thumbnail: "assets/images/image-waffle-thumbnail.jpg",
            mobile: "assets/images/image-waffle-mobile.jpg",
            tablet: "assets/images/image-waffle-tablet.jpg",
            desktop: "assets/images/image-waffle-desktop.jpg"
        },
        imageAlt: "A waffle topped with fresh berries"
    },
    {
        id: "creme-brulee",
        category: "Crème Brûlée",
        name: "Vanilla Bean Crème Brûlée",
        priceCents: 700,
        images: {
            thumbnail: "assets/images/image-creme-brulee-thumbnail.jpg",
            mobile: "assets/images/image-creme-brulee-mobile.jpg",
            tablet: "assets/images/image-creme-brulee-tablet.jpg",
            desktop: "assets/images/image-creme-brulee-desktop.jpg"
        },
        imageAlt: "A ramekin of crème brûlée with caramelized top"
    },
    {
        id: "macaron",
        category: "Macaron",
        name: "Macaron Mix of Five",
        priceCents: 800,
        images: {
            thumbnail: "assets/images/image-macaron-thumbnail.jpg",
            mobile: "assets/images/image-macaron-mobile.jpg",
            tablet: "assets/images/image-macaron-tablet.jpg",
            desktop: "assets/images/image-macaron-desktop.jpg"
        },
        imageAlt: "Colorful macarons in a small stack"
    },
    {
        id: "tiramisu",
        category: "Tiramisu",
        name: "Classic Tiramisu",
        priceCents: 550,
        images: {
            thumbnail: "assets/images/image-tiramisu-thumbnail.jpg",
            mobile: "assets/images/image-tiramisu-mobile.jpg",
            tablet: "assets/images/image-tiramisu-tablet.jpg",
            desktop: "assets/images/image-tiramisu-desktop.jpg"
        },
        imageAlt: "A slice of tiramisu dusted with cocoa"
    },
    {
        id: "baklava",
        category: "Baklava",
        name: "Pistachio Baklava",
        priceCents: 400,
        images: {
            thumbnail: "assets/images/image-baklava-thumbnail.jpg",
            mobile: "assets/images/image-baklava-mobile.jpg",
            tablet: "assets/images/image-baklava-tablet.jpg",
            desktop: "assets/images/image-baklava-desktop.jpg"
        },
        imageAlt: "A piece of baklava garnished with pistachios"
    },
    {
        id: "meringue",
        category: "Pie",
        name: "Lemon Meringue Pie",
        priceCents: 500,
        images: {
            thumbnail: "assets/images/image-meringue-thumbnail.jpg",
            mobile: "assets/images/image-meringue-mobile.jpg",
            tablet: "assets/images/image-meringue-tablet.jpg",
            desktop: "assets/images/image-meringue-desktop.jpg"
        },
        imageAlt: "A slice of lemon meringue pie"
    },
    {
        id: "cake",
        category: "Cake",
        name: "Red Velvet Cake",
        priceCents: 450,
        images: {
            thumbnail: "assets/images/image-cake-thumbnail.jpg",
            mobile: "assets/images/image-cake-mobile.jpg",
            tablet: "assets/images/image-cake-tablet.jpg",
            desktop: "assets/images/image-cake-desktop.jpg"
        },
        imageAlt: "A slice of red velvet cake"
    },
    {
        id: "brownie",
        category: "Brownie",
        name: "Salted Caramel Brownie",
        priceCents: 450,
        images: {
            thumbnail: "assets/images/image-brownie-thumbnail.jpg",
            mobile: "assets/images/image-brownie-mobile.jpg",
            tablet: "assets/images/image-brownie-tablet.jpg",
            desktop: "assets/images/image-brownie-desktop.jpg"
        },
        imageAlt: "A brownie drizzled with caramel"
    },
    {
        id: "panna-cotta",
        category: "Panna Cotta",
        name: "Vanilla Panna Cotta",
        priceCents: 650,
        images: {
            thumbnail: "assets/images/image-panna-cotta-thumbnail.jpg",
            mobile: "assets/images/image-panna-cotta-mobile.jpg",
            tablet: "assets/images/image-panna-cotta-tablet.jpg",
            desktop: "assets/images/image-panna-cotta-desktop.jpg"
        },
        imageAlt: "A panna cotta dessert in a glass"
    }
] as const;
