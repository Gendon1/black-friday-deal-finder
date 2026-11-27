// Same product, two stores: the price check that stops a shopper paying
// more at the wrong store. Every price below was reported by the roundup
// named in the note, on the same dates as the main board. The board's own
// deal is always the cheaper of the two; the other store's price is shown
// so the comparison is honest, not a cherry-pick.

export const comparisons = [
  {
    product: "Apple AirPods Pro 3",
    prices: [
      { store: "Target", price: 149.99, url: "https://www.target.com/s?searchTerm=AirPods+Pro+3" },
      { store: "Amazon", price: 179, url: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3" },
    ],
    note: "Target is $29 cheaper than Amazon for the same buds (Benzinga, 27 Nov 2026).",
  },
  {
    product: "Apple MacBook Air 13-inch (M5)",
    prices: [
      { store: "Amazon", price: 989, url: "https://www.amazon.com/s?k=MacBook+Air+M5+13" },
      { store: "Best Buy", price: 1049, url: "https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+M5+13" },
    ],
    note: "Amazon listed it $60 lower on 23 Nov (9to5Toys) — worth checking before buying at Best Buy.",
  },
  {
    product: "Bose QuietComfort Headphones",
    prices: [
      { store: "Amazon", price: 169, url: "https://www.amazon.com/s?k=Bose+QuietComfort+Headphones" },
      { store: "Target", price: 169.99, url: "https://www.target.com/s?searchTerm=Bose+QuietComfort+Headphones" },
    ],
    note: "A dead heat — a dollar apart, so buy from whichever store you prefer (Yahoo Shopping, 22 Nov 2026).",
  },
  {
    product: "Dyson V9 Motorbar cordless vacuum",
    prices: [
      { store: "Target", price: 269.99, url: "https://www.target.com/s?searchTerm=Dyson+V9+Motorbar" },
      { store: "Walmart", price: 270, url: "https://www.walmart.com/search?q=Dyson+V9+Motorbar" },
    ],
    note: "One cent apart — the two stores are matching each other (Target ad, via The Sun Report).",
  },
  {
    product: "Beats Solo 4 on-ear headphones",
    prices: [
      { store: "Target", price: 79.99, url: "https://www.target.com/s?searchTerm=Beats+Solo+4" },
      { store: "Best Buy", price: 100, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Beats+Solo+4" },
    ],
    note: "Target beats Best Buy by $20 on the same pair (Benzinga, 27 Nov 2026).",
  },
];

// The cheapest price in the comparison, and the store offering it.
export function cheapest(comparison) {
  return [...comparison.prices].sort((a, b) => a.price - b.price)[0];
}

// The saving from buying at the cheaper store instead of the dearer one.
export function compareSaving(comparison) {
  const sorted = [...comparison.prices].sort((a, b) => a.price - b.price);
  return +(sorted[sorted.length - 1].price - sorted[0].price).toFixed(2);
}
