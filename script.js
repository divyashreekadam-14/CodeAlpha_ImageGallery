/* =========================
   GET ELEMENTS
========================= */

const galleryItems = document.querySelectorAll(".gallery-item");

const categoryButtons = document.querySelectorAll(".category-btn");

const searchInput = document.getElementById("searchInput");

const clearSearch = document.getElementById("clearSearch");

const visibleCount = document.getElementById("visibleCount");

const noResults = document.getElementById("noResults");

/* =========================
   LIGHTBOX ELEMENTS
========================= */

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxTitle = document.getElementById("lightboxTitle");

const lightboxCategory = document.getElementById("lightboxCategory");

const currentImage = document.getElementById("currentImage");

const totalImages = document.getElementById("totalImages");

const closeBtn = document.getElementById("closeBtn");

const prevBtn = document.getElementById("prevBtn");

const nextBtn = document.getElementById("nextBtn");

/* =========================
   VARIABLES
========================= */

let currentCategory = "all";

let visibleItems = [];

let currentIndex = 0;

/* =========================
   FILTER FUNCTION
========================= */

function filterGallery() {
  const searchText = searchInput.value.trim().toLowerCase();

  let count = 0;

  galleryItems.forEach(function (item) {
    const category = item.dataset.category.toLowerCase();

    const name = item.dataset.name.toLowerCase();

    const matchesCategory =
      currentCategory === "all" || category === currentCategory;

    const matchesSearch =
      name.includes(searchText) || category.includes(searchText);

    if (matchesCategory && matchesSearch) {
      item.style.display = "";

      count++;
    } else {
      item.style.display = "none";
    }
  });

  /* Update counter */

  visibleCount.textContent = count;

  /* No results */

  if (count === 0) {
    noResults.style.display = "block";
  } else {
    noResults.style.display = "none";
  }

  /* Search clear button */

  if (searchText.length > 0) {
    clearSearch.style.display = "block";
  } else {
    clearSearch.style.display = "none";
  }
}

/* =========================
   CATEGORY FILTER
========================= */

categoryButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    /* Remove active class */

    categoryButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });

    /* Add active class */

    button.classList.add("active");

    /* Set category */

    currentCategory = button.dataset.category;

    /* Filter gallery */

    filterGallery();
  });
});

/* =========================
   SEARCH
========================= */

searchInput.addEventListener("input", function () {
  filterGallery();
});

/* =========================
   CLEAR SEARCH
========================= */

clearSearch.addEventListener("click", function () {
  searchInput.value = "";

  filterGallery();

  searchInput.focus();
});

/* =========================
   GET VISIBLE IMAGES
========================= */

function updateVisibleItems() {
  visibleItems = Array.from(galleryItems).filter(function (item) {
    return item.style.display !== "none";
  });
}

/* =========================
   OPEN LIGHTBOX
========================= */

galleryItems.forEach(function (item) {
  item.addEventListener("click", function () {
    updateVisibleItems();

    currentIndex = visibleItems.indexOf(item);

    showImage(currentIndex);

    lightbox.classList.add("show");

    document.body.style.overflow = "hidden";
  });
});

/* =========================
   SHOW IMAGE
========================= */

function showImage(index) {
  if (visibleItems.length === 0) {
    return;
  }

  /* Loop backwards */

  if (index < 0) {
    index = visibleItems.length - 1;
  }

  /* Loop forwards */

  if (index >= visibleItems.length) {
    index = 0;
  }

  currentIndex = index;

  const item = visibleItems[currentIndex];

  const image = item.querySelector("img");

  const title = item.querySelector("h3").textContent;

  const category = item.querySelector("p").textContent;

  /* Update lightbox */

  lightboxImage.src = image.src;

  lightboxImage.alt = image.alt;

  lightboxTitle.textContent = title;

  lightboxCategory.textContent = category;

  currentImage.textContent = currentIndex + 1;

  totalImages.textContent = visibleItems.length;
}

/* =========================
   CLOSE LIGHTBOX
========================= */

function closeLightbox() {
  lightbox.classList.remove("show");

  document.body.style.overflow = "";
}

closeBtn.addEventListener("click", closeLightbox);

/* =========================
   PREVIOUS
========================= */

prevBtn.addEventListener("click", function (event) {
  event.stopPropagation();

  showImage(currentIndex - 1);
});

/* =========================
   NEXT
========================= */

nextBtn.addEventListener("click", function (event) {
  event.stopPropagation();

  showImage(currentIndex + 1);
});

/* =========================
   CLICK OUTSIDE
========================= */

lightbox.addEventListener("click", function (event) {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

/* =========================
   KEYBOARD CONTROLS
========================= */

document.addEventListener("keydown", function (event) {
  if (!lightbox.classList.contains("show")) {
    return;
  }

  /* Escape */

  if (event.key === "Escape") {
    closeLightbox();
  }

  /* Previous */

  if (event.key === "ArrowLeft") {
    showImage(currentIndex - 1);
  }

  /* Next */

  if (event.key === "ArrowRight") {
    showImage(currentIndex + 1);
  }
});

/* =========================
   INITIALIZE
========================= */

filterGallery();
