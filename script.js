const menu = document.getElementById("menu");
const nav = document.getElementById("nav");
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menu && nav) {
  menu.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  nav.addEventListener("click", (event) => {
    const target = event.target;
    if (target instanceof HTMLAnchorElement) {
      nav.classList.remove("open");
    }
  });
}

// "More" dropdown in the top bar
const more = document.getElementById("nav-more");
const moreBtn = document.getElementById("nav-more-btn");

if (more && moreBtn) {
  const setMoreOpen = (open) => {
    more.classList.toggle("open", open);
    moreBtn.setAttribute("aria-expanded", String(open));
  };

  moreBtn.addEventListener("click", () => {
    setMoreOpen(!more.classList.contains("open"));
  });

  more.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) setMoreOpen(false);
  });

  document.addEventListener("click", (event) => {
    if (!more.contains(event.target)) setMoreOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMoreOpen(false);
  });
}

// Lightbox logic
const lightbox = document.getElementById('lightbox');
if (lightbox) {
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeLightbox = document.querySelector('.lightbox-close');

  document.querySelectorAll('.pub-image').forEach(img => {
    img.addEventListener('click', function() {
      lightbox.style.display = "flex";
      lightboxImg.src = this.dataset.full || this.src;
      lightboxCaption.innerHTML = this.alt;
    });
  });

  closeLightbox.addEventListener('click', () => {
    lightbox.style.display = "none";
  });

  lightbox.addEventListener('click', (e) => {
    if(e.target !== lightboxImg) {
      lightbox.style.display = "none";
    }
  });
}
