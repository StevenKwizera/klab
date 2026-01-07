export type ProductId =
  | "waffle"
  | "creme-brulee"
  | "macaron"
  | "tiramisu"
  | "baklava"
  | "meringue"
  | "cake"
  | "brownie"
  | "panna-cotta";

export type ProductImages = {
  readonly thumbnail: string;
  readonly mobile: string;
  readonly tablet: string;
  readonly desktop: string;
};

export type Product = {
  readonly id: ProductId;
  readonly category: string;
  readonly name: string;
  readonly priceCents: number;
  readonly images: ProductImages;
  readonly imageAlt: string;
};

export type CartLine = {
  readonly product: Product;
  readonly quantity: number;
  readonly lineTotalCents: number;
};
