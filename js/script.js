// JELITA — cerita destinasi tersusun per era, dengan peta mini interaktif.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".story-section");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navigation?.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));

let lastStorySection = "beranda";
let lastStoryPlace = "";

function makeMapPageUrl(place, placeKey, sectionId) {
  const url = new URL("peta.html", window.location.href);
  url.searchParams.set("destination", place.webgisName || place.name);
  url.searchParams.set("returnTo", sectionId);
  url.searchParams.set("placeKey", placeKey);
  return url.href;
}

function renderPlaceCard(place, placeKey, sectionId) {
  const destination = place.webgisName || place.name;
  const previewUrl = new URL("webgis/index.html", window.location.href);
  previewUrl.searchParams.set("embed", "1");
  previewUrl.searchParams.set("preview", "1");
  previewUrl.searchParams.set("interactive", "1");
  previewUrl.searchParams.set("destination", destination);

  const fullMapUrl = makeMapPageUrl(place, placeKey, sectionId);
  return `
    <article class="place-detail-card era-place-card" id="story-place-${escapeHTML(placeKey)}" data-place-key="${escapeHTML(placeKey)}">
      <div class="place-detail-image-wrap place-detail-map-wrap">
        <iframe class="place-detail-map-preview"
          src="${escapeHTML(previewUrl.href)}"
          title="Peta interaktif lokasi ${escapeHTML(place.name)}"
          loading="lazy"
          tabindex="0"
          allow="geolocation"
          aria-label="Peta interaktif lokasi ${escapeHTML(place.name)}"></iframe>
        <div class="place-map-preview-label">
          <span class="place-map-dot"></span> PETA INTERAKTIF · POI JELITA
        </div>
        <a class="place-map-expand" href="${escapeHTML(fullMapUrl)}">Buka WebGIS ↗</a>
      </div>
      <div class="place-detail-content">
        <div class="place-detail-topline">
          <span class="place-era-label">${escapeHTML(place.era)}</span>
          <span class="place-era-year">${escapeHTML(place.year)}</span>
        </div>
        <h3>${escapeHTML(place.name)}</h3>
        <div class="place-facts">
          <div class="place-fact">
            <span>TIMELINE</span>
            <strong>${escapeHTML(place.year)}</strong>
          </div>
          <div class="place-fact">
            <span>LOKASI</span>
            <strong>${escapeHTML(place.address)}</strong>
          </div>
        </div>
        <h4>Riwayat singkat</h4>
        <p>${escapeHTML(place.history)}</p>
        <h4>Makna dalam sejarah kota</h4>
        <p>${escapeHTML(place.meaning)}</p>
        <div class="place-detail-actions">
          <a class="place-map-link" href="${escapeHTML(fullMapUrl)}">Lihat lokasi di WebGIS →</a>
          <a class="place-source-link" href="${escapeHTML(place.source)}" target="_blank" rel="noopener">Sumber sejarah: ${escapeHTML(place.sourceLabel)} ↗</a>
        </div>
      </div>
    </article>`;
}

function renderAllEraStories() {
  document.querySelectorAll(".story-section").forEach((section) => {
    const panel = section.querySelector(".place-detail-panel");
    const chips = [...section.querySelectorAll(".place-chip")];
    if (!panel || !chips.length) return;
    const cards = chips.map((button) => {
      const key = button.dataset.place;
      const place = window.JELITA_PLACES?.[key];
      return place ? renderPlaceCard(place, key, section.id) : "";
    }).filter(Boolean).join("");
    panel.insertAdjacentHTML("beforeend", cards);
    panel.hidden = false;
    section.querySelector(".place-explorer")?.setAttribute("aria-hidden", "true");
  });
}
renderAllEraStories();

// Catat bagian dan destinasi yang sedang dibaca agar tombol Peta dapat kembali ke titik cerita terakhir.
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        lastStorySection = entry.target.id || lastStorySection;
        navLinks.forEach((link) => {
          const href = link.getAttribute("href") || "";
          link.classList.toggle("active", href === `#${lastStorySection}`);
        });
      }
    });
  }, { rootMargin: "-25% 0px -55% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));

  const placeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        lastStoryPlace = entry.target.dataset.placeKey || lastStoryPlace;
        lastStorySection = entry.target.closest(".story-section")?.id || lastStorySection;
      }
    });
  }, { rootMargin: "-35% 0px -45% 0px" });
  document.querySelectorAll(".era-place-card").forEach((card) => placeObserver.observe(card));
}

// Pautkan navigasi Peta ke lokasi cerita terakhir yang terlihat.
const mapNavLink = [...navLinks].find((link) => /peta\.html/.test(link.getAttribute("href") || ""));
if (mapNavLink) {
  mapNavLink.addEventListener("click", (event) => {
    event.preventDefault();
    const url = new URL("peta.html", window.location.href);
    url.searchParams.set("returnTo", lastStorySection || "beranda");
    if (lastStoryPlace) {
      const place = window.JELITA_PLACES?.[lastStoryPlace];
      if (place) {
        url.searchParams.set("destination", place.webgisName || place.name);
        url.searchParams.set("placeKey", lastStoryPlace);
      }
    }
    window.location.href = url.href;
  });
}

// Pulihkan posisi persis ketika pengguna kembali dari halaman WebGIS.
function restoreStoryPosition() {
  const params = new URLSearchParams(window.location.search);
  const returnTo = params.get("returnTo");
  const placeKey = params.get("placeKey");
  if (!returnTo && !placeKey) return;
  if (returnTo) lastStorySection = returnTo;
  if (placeKey) lastStoryPlace = placeKey;
  const target = placeKey
    ? document.getElementById(`story-place-${placeKey}`)
    : document.getElementById(returnTo);
  if (target) {
    window.setTimeout(() => {
      target.scrollIntoView({ behavior: "auto", block: placeKey ? "center" : "start" });
      const section = target.closest(".story-section") || target;
      lastStorySection = section.id || lastStorySection;
    }, 250);
  }
  // Bersihkan parameter setelah posisi dipulihkan agar refresh berikutnya normal.
  window.history.replaceState({}, "", window.location.pathname + window.location.hash);
}
restoreStoryPosition();

// Galeri visual tetap tersedia. Tombol "Baca kisah" menggulir ke kartu destinasi yang sesuai.
function renderStoryGalleries() {
  document.querySelectorAll("[data-gallery]").forEach((gallery) => {
    const keys = (gallery.dataset.gallery || "").split(",").map((key) => key.trim()).filter(Boolean);
    const title = gallery.dataset.galleryTitle || "Arsip visual";
    const cards = keys.map((key) => {
      const place = window.JELITA_PLACES?.[key];
      if (!place) return "";
      const image = escapeHTML(place.image || "");
      const name = escapeHTML(place.name || "");
      const era = escapeHTML(place.era || "");
      const credit = escapeHTML(place.photo || "Sumber foto");
      const photoUrl = escapeHTML(place.photoUrl || "#");
      const year = escapeHTML((place.year || "").split(";")[0]);
      return `
        <figure class="gallery-card">
          <div class="gallery-photo-wrap">
            <img class="gallery-photo" src="${image}" alt="${name}" loading="lazy">
          </div>
          <figcaption class="gallery-caption">
            <strong>${name}</strong>
            <span>${era} · ${year}</span>
            <span class="gallery-credit">Foto: <a href="${photoUrl}" target="_blank" rel="noopener">${credit}</a></span>
            <button class="gallery-open" type="button" data-gallery-place="${escapeHTML(key)}">Lihat kisah ↗</button>
          </figcaption>
        </figure>`;
    }).join("");
    gallery.innerHTML = `
      <div class="gallery-heading">
        <div><span>ARSIP VISUAL / JELITA</span><h3>${escapeHTML(title)}</h3></div>
        <span class="gallery-count">${keys.length.toString().padStart(2, "0")} LOKASI</span>
      </div>
      <div class="gallery-grid">${cards}</div>`;
    gallery.querySelectorAll(".gallery-photo").forEach((img) => {
      img.addEventListener("error", () => {
        img.closest(".gallery-photo-wrap")?.classList.add("image-fallback");
        img.remove();
      }, { once: true });
    });
    gallery.querySelectorAll(".gallery-open").forEach((openButton) => {
      openButton.addEventListener("click", () => {
        const key = openButton.dataset.galleryPlace;
        const card = document.getElementById(`story-place-${key}`);
        if (card) {
          lastStoryPlace = key;
          lastStorySection = card.closest(".story-section")?.id || lastStorySection;
          card.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });
  });
}
renderStoryGalleries();
