export function formatMoneyFromCents(cents: number): string {
    const dollars = cents / 100;
    return dollars.toLocaleString(undefined, {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}
