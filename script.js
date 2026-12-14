const grid = document.getElementById("frames-grid");
const filters = document.getElementById("filters");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

function showPhotos(cat) {
  grid.innerHTML = "";
  photos.forEach(function (p) {
    if (cat !== "all" && p.cat !== cat) return;
    const img = document.createElement("img");
    img.src = "images/" + encodeURI(p.file);
    img.alt = p.title;
    img.loading = "lazy";
    img.addEventListener("click", function () {
      lightboxImg.src = img.src;
      lightbox.classList.add("open");
    });
    grid.appendChild(img);
  });
}

function makeButtons() {
  const cats = ["all"].concat(Array.from(new Set(photos.map(function (p) { return p.cat; }))));
  cats.forEach(function (cat) {
    const b = document.createElement("button");
    b.textContent = cat;
    if (cat === "all") b.classList.add("active");
    b.addEventListener("click", function () {
      document.querySelectorAll("#filters button").forEach(function (x) {
        x.classList.remove("active");
      });
      b.classList.add("active");
      showPhotos(cat);
    });
    filters.appendChild(b);
  });
}

lightbox.addEventListener("click", function () {
  lightbox.classList.remove("open");
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") lightbox.classList.remove("open");
});

makeButtons();
showPhotos("all");