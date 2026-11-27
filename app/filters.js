// Searching, filtering and sorting for the deal board. Pure functions over
// the deal list, so the page and the detail view share one set of rules.

export function discountPct(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function savedDollars(deal) {
  return Math.max(0, +(deal.was - deal.price).toFixed(2));
}

export function money(amount) {
  return "$" + amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// The live filter state: what the shopper typed and picked.
export function blankFilters() {
  return { query: "", category: "All", store: "All", minDiscount: 0, verdict: "All", sort: "discount" };
}

// Keep only the deals that match every active filter.
export function applyFilters(allDeals, filters) {
  const needle = filters.query.trim().toLowerCase();
  return allDeals.filter((deal) => {
    if (needle && !`${deal.title} ${deal.store} ${deal.category}`.toLowerCase().includes(needle)) return false;
    if (filters.category !== "All" && deal.category !== filters.category) return false;
    if (filters.store !== "All" && deal.store !== filters.store) return false;
    if (filters.verdict !== "All" && deal.verdict !== filters.verdict) return false;
    if (discountPct(deal) < filters.minDiscount) return false;
    return true;
  });
}

// Order a filtered list the way the shopper asked.
export function applySort(list, sort) {
  const ranked = [...list];
  if (sort === "discount") ranked.sort((a, b) => discountPct(b) - discountPct(a) || savedDollars(b) - savedDollars(a));
  else if (sort === "saved") ranked.sort((a, b) => savedDollars(b) - savedDollars(a));
  else if (sort === "price-low") ranked.sort((a, b) => a.price - b.price);
  else if (sort === "price-high") ranked.sort((a, b) => b.price - a.price);
  else if (sort === "verdict") {
    const order = { "new-low": 0, strong: 1, fair: 2, watch: 3 };
    ranked.sort((a, b) => order[a.verdict] - order[b.verdict] || discountPct(b) - discountPct(a));
  }
  return ranked;
}

// The three strongest "new low" deals, for the hero strip at the top.
export function topPicks(allDeals, count = 3) {
  return applySort(
    allDeals.filter((deal) => deal.verdict === "new-low"),
    "saved",
  ).slice(0, count);
}

// How many dollars the whole board saves, added up across every deal.
export function totalSavings(allDeals) {
  return +allDeals.reduce((sum, deal) => sum + savedDollars(deal), 0).toFixed(2);
}

// How many deals sit in each category, for the chips' counts.
export function countByCategory(allDeals) {
  const counts = {};
  for (const deal of allDeals) counts[deal.category] = (counts[deal.category] ?? 0) + 1;
  return counts;
}
