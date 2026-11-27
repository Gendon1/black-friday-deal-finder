// Turning deals into page markup. Every card shows the same facts the
// board checked: product, store, sale price, usual price, discount, the
// maker's verdict with its evidence, when the price was checked, where it
// was read, and a link to the product at the store.

import { discountPct, money, savedDollars } from "./filters.js";
import { VERDICTS } from "./deals.js";

function checkedLabel(iso) {
  const date = new Date(iso);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
    timeZone: "UTC",
  });
}

function verdictClass(verdict) {
  return `verdict verdict-${verdict}`;
}

// One deal card for the grid. The whole card is a link to the detail view;
// the store link inside it goes to the store.
export function dealCard(deal) {
  const pct = discountPct(deal);
  return `
<article class="card" data-id="${deal.id}" data-verdict="${deal.verdict}">
  <a class="card-link" href="#/deal/${deal.id}" aria-label="Details for ${deal.title}">
    <div class="card-top">
      <span class="store">${deal.store}</span>
      <span class="category">${deal.category}</span>
    </div>
    <h3 class="card-title">${deal.title}</h3>
    <div class="prices">
      <span class="sale">${money(deal.price)}</span>
      <span class="was"><s>${money(deal.was)}</s></span>
      <span class="pct">-${pct}%</span>
    </div>
    <p class="saved">You save ${money(savedDollars(deal))}</p>
    <p class="${verdictClass(deal.verdict)}">${VERDICTS[deal.verdict]}</p>
    <p class="note">${deal.note}</p>
    <p class="checked">Checked ${checkedLabel(deal.checked)} · ${deal.source}</p>
  </a>
  <a class="store-link" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} ↗</a>
</article>`;
}

export function dealGrid(list) {
  if (list.length === 0) {
    return `<p class="empty">No deals match those filters. Loosen the search or clear a filter to see the full board.</p>`;
  }
  return `<div class="grid">${list.map(dealCard).join("")}</div>`;
}

// The hero strip: the three biggest "new low" savings.
export function topPicksStrip(picks) {
  const items = picks
    .map(
      (deal) => `<li><a href="#/deal/${deal.id}"><strong>${deal.title}</strong> — ${money(deal.price)} <s>${money(deal.was)}</s> <em>save ${money(savedDollars(deal))}</em> at ${deal.store}</a></li>`,
    )
    .join("");
  return `<section class="picks" aria-label="Best deals today"><h2>Best deals today</h2><ol>${items}</ol></section>`;
}

// The full detail view for one deal, reached from its card.
export function dealDetail(deal) {
  const pct = discountPct(deal);
  return `
<section class="detail">
  <p><a class="back" href="#/">← Back to all deals</a></p>
  <span class="store">${deal.store}</span>
  <span class="category">${deal.category}</span>
  <h2>${deal.title}</h2>
  <div class="prices big">
    <span class="sale">${money(deal.price)}</span>
    <span class="was"><s>${money(deal.was)}</s></span>
    <span class="pct">-${pct}%</span>
  </div>
  <p class="saved">You save ${money(savedDollars(deal))} off the usual price.</p>
  <p class="${verdictClass(deal.verdict)}">${VERDICTS[deal.verdict]}</p>
  <p class="note">${deal.note}</p>
  <dl class="facts">
    <div><dt>Store</dt><dd>${deal.store}</dd></div>
    <div><dt>Category</dt><dd>${deal.category}</dd></div>
    <div><dt>Checked</dt><dd>${checkedLabel(deal.checked)}</dd></div>
    <div><dt>Price source</dt><dd>${deal.source}</dd></div>
  </dl>
  <p><a class="store-link big" href="${deal.url}" target="_blank" rel="noopener">View this product at ${deal.store} ↗</a></p>
  <p class="fine">Prices move fast on Black Friday — confirm the price at the store before you buy.</p>
</section>`;
}

// One row of the same-product, two-store comparison table.
export function compareRow(comparison) {
  const [cheap, dear] = [...comparison.prices].sort((a, b) => a.price - b.price);
  const gap = +(dear.price - cheap.price).toFixed(2);
  return `<tr>
    <td>${comparison.product}</td>
    <td><a href="${cheap.url}" target="_blank" rel="noopener">${cheap.store} ${money(cheap.price)}</a></td>
    <td><a href="${dear.url}" target="_blank" rel="noopener">${dear.store} ${money(dear.price)}</a></td>
    <td class="gap">Save ${money(gap)}</td>
  </tr>`;
}

export function compareTable(rows) {
  return `<section class="compare" aria-label="Same product, two stores">
  <h2>Same product, two stores</h2>
  <p>Five products where the price differs between stores — the cheaper store is listed first.</p>
  <table>
    <thead><tr><th>Product</th><th>Cheaper</th><th>Dearer</th><th>Difference</th></tr></thead>
    <tbody>${rows.map(compareRow).join("")}</tbody>
  </table>
</section>`;
}
