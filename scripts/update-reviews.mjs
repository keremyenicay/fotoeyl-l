// Google yorumlarını Places API (New) ile çekip index.html'i günceller.
// Gerekli ortam değişkenleri: GOOGLE_PLACES_API_KEY, GOOGLE_PLACE_ID
// Google API en fazla 5 yorum döndürür; daha önce görülenler data/reviews.json'da
// birikir, böylece zamanla tüm yorumlar sitede kalır.
import { readFileSync, writeFileSync } from "node:fs";

const KEY = process.env.GOOGLE_PLACES_API_KEY;
const PLACE_ID = process.env.GOOGLE_PLACE_ID;
if (!KEY || !PLACE_ID) {
  console.error("GOOGLE_PLACES_API_KEY ve GOOGLE_PLACE_ID tanımlı olmalı.");
  process.exit(1);
}

const STORE = "data/reviews.json";
const HTML = "index.html";

const res = await fetch(
  `https://places.googleapis.com/v1/places/${encodeURIComponent(PLACE_ID)}?languageCode=tr`,
  {
    headers: {
      "X-Goog-Api-Key": KEY,
      "X-Goog-FieldMask": "rating,userRatingCount,reviews",
    },
  }
);
if (!res.ok) {
  console.error(`Places API hatası ${res.status}: ${await res.text()}`);
  process.exit(1);
}
const place = await res.json();
if (typeof place.rating !== "number" || typeof place.userRatingCount !== "number") {
  console.error("Yanıtta puan bilgisi yok:", JSON.stringify(place));
  process.exit(1);
}

console.log(`Google'dan gelen: puan ${place.rating}, ${place.userRatingCount} değerlendirme, ${(place.reviews ?? []).length} yorum`);
for (const r of place.reviews ?? []) {
  console.log(`- ${r.authorAttribution?.displayName} (${r.rating}★): ${(r.originalText?.text ?? r.text?.text ?? "(yazısız)").slice(0, 60)}`);
}

// Biriken yorumlarla birleştir (aynı kişi yorumunu güncellerse yenisi geçerli olur)
const store = JSON.parse(readFileSync(STORE, "utf8"));
const byAuthor = new Map(store.reviews.map((r) => [r.author, r]));
for (const r of place.reviews ?? []) {
  const author = r.authorAttribution?.displayName?.trim();
  if (!author) continue;
  byAuthor.set(author, {
    author,
    rating: r.rating,
    text: (r.originalText?.text ?? r.text?.text ?? "").trim(),
    time: r.publishTime,
  });
}
const reviews = [...byAuthor.values()].sort((a, b) => (b.time ?? "").localeCompare(a.time ?? ""));
writeFileSync(
  STORE,
  JSON.stringify({ rating: place.rating, count: place.userRatingCount, reviews }, null, 2) + "\n"
);

// HTML'i güncelle
const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const initials = (name) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toLocaleUpperCase("tr")).join("");
const stars = (n) => "★".repeat(Math.round(n)) + "☆".repeat(5 - Math.round(n));

const cards = reviews
  .map(
    (r) => `          <div class="review reveal">
            <span class="stars">${stars(r.rating)}</span>
            <p>“${esc(r.text || `${r.rating} yıldızlı bir deneyim.`)}”</p>
            <div class="who"><span class="av">${esc(initials(r.author))}</span><div><b>${esc(r.author)}</b><span>Google değerlendirmesi</span></div></div>
          </div>`
  )
  .join("\n");

const ratingTr = place.rating.toFixed(1).replace(".", ",");
const ratingEn = place.rating.toFixed(1);
const count = String(place.userRatingCount);

let html = readFileSync(HTML, "utf8");
const before = html;
const mustReplace = (re, to, label) => {
  if (!re.test(html)) {
    console.error(`index.html içinde bulunamadı: ${label}`);
    process.exit(1);
  }
  html = html.replace(re, to);
};
mustReplace(
  /(<!-- REVIEWS:START -->\n)[\s\S]*?(\n<!-- REVIEWS:END -->)/,
  `$1${cards}$2`,
  "REVIEWS işaretleri"
);
mustReplace(/(data-g="rating">)[^<]*/, `$1${ratingTr}`, 'data-g="rating"');
mustReplace(/(data-g="count">)[^<]*/, `$1${count}`, 'data-g="count"');
mustReplace(/("ratingValue":\s*")[^"]*/, `$1${ratingEn}`, "ratingValue");
mustReplace(/("reviewCount":\s*")[^"]*/, `$1${count}`, "reviewCount");
html = html.replace(/★( ?)\d,\d/g, `★$1${ratingTr}`);

if (html !== before) {
  writeFileSync(HTML, html);
  console.log(`Güncellendi: ${ratingTr} puan, ${count} değerlendirme, ${reviews.length} yorum.`);
} else {
  console.log("Değişiklik yok.");
}
