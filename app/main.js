// Wiring for the deal board: reads the shopper's filters, renders the
// grid, and routes between the board and one deal's detail view.
// Routes: "#/" is the full board, "#/deal/<id>" is one deal's page,
// "#/category/<name>" opens the board filtered to that category.

import { CATEGORIES, CHECKED_AT, STORES, deals } from "./deals.js";
import { comparisons } from "./compare.js";
import { applyFilters, applySort, blankFilters, countByCategory, discountPct, topPicks } from "./filters.js";
import { compareTable, dealDetail, dealGrid, topPicksStrip } from "./render.js";

const board = document.getElementById("board");
const summary = document.getElementById("summary");
const searchBox = document.getElementById("search");
const categoryRow = document.getElementById("categories");
const storePick = document.getElementById("store");
const discountPick = document.getElementById("discount");
const verdictPick = document.getElementById("verdict");
const sortPick = document.getElementById("sort");

const filters = blankFilters();
const counts = countByCategory(deals);

function categoryChips() {
  const chips = [{ name: "All", count: deals.length }];
  for (const name of CATEGORIES) chips.push({ name, count: counts[name] ?? 0 });
  categoryRow.innerHTML = chips
    .map(
      (chip) =>
        `<button type="button" data-category="${chip.name}" aria-pressed="${filters.category === chip.name}">${chip.name} (${chip.count})</button>`,
    )
    .join("");
}

function storeOptions() {
  storePick.innerHTML =
    `<option value="All">All stores</option>` + STORES.map((store) => `<option value="${store}">${store}</option>`).join("");
}

function renderBoard() {
  document.title = "BargainHound — Black Friday 2026 Deal Finder";
  categoryChips();
  const visible = applySort(applyFilters(deals, filters), filters.sort);
  const best = topPicks(deals);
  summary.textContent = `${visible.length} of ${deals.length} deals · all prices checked 27 Nov 2026, 10:00 UTC`;
  board.innerHTML = topPicksStrip(best) + dealGrid(visible) + compareTable(comparisons);
}

function renderDetail(id) {
  const deal = deals.find((item) => item.id === id);
  if (!deal) {
    document.title = "Deal not found — BargainHound";
    board.innerHTML = `<p class="empty">That deal is not on the board. <a href="#/">Back to all deals</a></p>`;
    summary.textContent = "";
    return;
  }
  document.title = `${deal.title} — BargainHound`;
  summary.textContent = `${deal.title} · ${deal.store} · checked 27 Nov 2026, 10:00 UTC`;
  board.innerHTML = dealDetail(deal);
}

// Read the hash route and show the board or one deal.
function route() {
  const hash = location.hash || "#/";
  const dealMatch = hash.match(/^#\/deal\/([\w-]+)$/);
  if (dealMatch) {
    renderDetail(dealMatch[1]);
    window.scrollTo(0, 0);
    return;
  }
  const categoryMatch = hash.match(/^#\/category\/(.+)$/);
  if (categoryMatch) {
    const name = decodeURIComponent(categoryMatch[1]);
    if (CATEGORIES.includes(name)) filters.category = name;
  }
  renderBoard();
}

searchBox.addEventListener("input", () => {
  filters.query = searchBox.value;
  renderBoard();
});

categoryRow.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  filters.category = button.dataset.category;
  renderBoard();
});

storePick.addEventListener("change", () => {
  filters.store = storePick.value;
  renderBoard();
});

discountPick.addEventListener("change", () => {
  filters.minDiscount = Number(discountPick.value);
  renderBoard();
});

verdictPick.addEventListener("change", () => {
  filters.verdict = verdictPick.value;
  renderBoard();
});

sortPick.addEventListener("change", () => {
  filters.sort = sortPick.value;
  renderBoard();
});

document.getElementById("clear-filters").addEventListener("click", () => {
  Object.assign(filters, blankFilters());
  searchBox.value = "";
  storePick.value = "All";
  discountPick.value = "0";
  verdictPick.value = "All";
  sortPick.value = "discount";
  location.hash = "#/";
  renderBoard();
});

storeOptions();
window.addEventListener("hashchange", route);
document.getElementById("checked-at").textContent = new Date(CHECKED_AT).toLocaleString("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZoneName: "short",
  timeZone: "UTC",
});
route();
