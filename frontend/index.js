let api = "http://localhost:3000/review";
let reviewList = [];
let selectedRating = 0;

// ─── On page load ────────────────────────────────────────────────────────────
window.addEventListener("DOMContentLoaded", () => {
  setupStars();
  setupSearch();
  setupFormSubmit();
  // ✅ on load show empty state — can't fetch all reviews (no such endpoint)
  renderReviews();
});

// ─── Fetch reviews by company name ───────────────────────────────────────────
async function fetchReviews(companyName) {
  // ✅ GET /review/get-review/:companyName  (route param, not query string)
  const result = await axios.get(
    `${api}/get-review/${encodeURIComponent(companyName)}`,
  );
  reviewList = result.data.data || result.data;
}

// ─── Fetch + Render ───────────────────────────────────────────────────────────
async function showReviews(companyName) {
  if (!companyName || companyName.trim() === "") {
    // ✅ nothing to search — clear list and show empty state
    reviewList = [];
    renderReviews();
    return;
  }
  await fetchReviews(companyName.trim());
  renderReviews();
}

// ─── Render Review Cards ──────────────────────────────────────────────────────
function renderReviews() {
  // COMPANY CARD
  let list = document.querySelector("#reviewList");
  let emptyState = document.querySelector("#emptyState");
  let companyDisplay = document.querySelector("#searchInput").value.trim();
  let stats = getCompanyStats();

  // Remove old card if exists
  let oldCard = document.querySelector(".company-summary-card");
  if (oldCard) oldCard.remove();

  if (stats && companyDisplay) {
    let card = document.createElement("div");
    card.className = "company-summary-card";

    let starsHTML = "";
    let rounded = Math.round(stats.average);

    for (let i = 1; i <= 5; i++) {
      starsHTML += `<span class="${i <= rounded ? "lit" : ""}">★</span>`;
    }

    card.innerHTML = `
    <div class="summary-header">
      <div class="summary-name">${companyDisplay}</div>
      <div class="summary-stars">${starsHTML}</div>
      <div class="summary-meta">
        ⭐ ${stats.average} · ${stats.totalReviews} reviews
      </div>
    </div>
  `;

    list.prepend(card); // 👈 TOP insert
  }

  list.querySelectorAll(".review-card").forEach((card) => card.remove());

  if (reviewList.length === 0) {
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";

  for (let i = 0; i < reviewList.length; i++) {
    let review = reviewList[i];

    // ✅ company name comes from the search input since it's not in Review model
    let companyDisplay = document.querySelector("#searchInput").value.trim();
    let initial = companyDisplay ? companyDisplay[0].toUpperCase() : "?";

    let starsHTML = "";
    for (let s = 1; s <= 5; s++) {
      starsHTML += `<span class="${s <= review.rating ? "lit" : ""}">★</span>`;
    }

    let card = document.createElement("div");
    card.className = "review-card";
    card.innerHTML = `
      <div class="review-card-header">
        <div class="company-avatar">${initial}</div>
        <div class="company-meta">
          <div class="company-name-text">${companyDisplay}</div>
          <div class="review-stars">${starsHTML}</div>
        </div>
      </div>
      <div class="review-body">
        <div class="review-col pros">
          <div class="review-col-label">Pros</div>
          <p>${review.pros}</p>
        </div>
        <div class="review-col cons">
          <div class="review-col-label">Cons</div>
          <p>${review.cons}</p>
        </div>
      </div>
    `;

    list.appendChild(card);
  }
}

// ─── Calculate average rating  ──────────────────────────────────────────────────────
function getCompanyStats() {
  if (reviewList.length === 0) return null;

  let total = 0;
  for (let r of reviewList) {
    total += r.rating;
  }

  const avg = (total / reviewList.length).toFixed(1);

  return {
    average: avg,
    totalReviews: reviewList.length,
  };
}

// ─── Star Rating Setup ────────────────────────────────────────────────────────
function setupStars() {
  let stars = document.querySelectorAll(".star");

  stars.forEach((star) => {
    star.addEventListener("click", () => {
      selectedRating = parseInt(star.dataset.value);
      document.querySelector("#ratingValue").value = selectedRating;
      updateStarUI(selectedRating);
    });

    star.addEventListener("mouseenter", () => {
      updateStarUI(parseInt(star.dataset.value));
    });
  });

  document.querySelector("#starRow").addEventListener("mouseleave", () => {
    updateStarUI(selectedRating);
  });
}

function updateStarUI(value) {
  let stars = document.querySelectorAll(".star");
  stars.forEach((star) => {
    let starVal = parseInt(star.dataset.value);
    star.classList.toggle("active", starVal <= value);
  });
}

// ─── Search Setup ─────────────────────────────────────────────────────────────
function setupSearch() {
  let searchInput = document.querySelector("#searchInput");
  let searchButton = document.querySelector("#searchBtn");

  // search button click
  searchButton.addEventListener("click", () => {
    showReviews(searchInput.value.trim());
  });

  // search on Enter key
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      showReviews(searchInput.value.trim());
    }
  });

  // clear results if input is cleared
  searchInput.addEventListener("input", () => {
    if (searchInput.value.trim() === "") {
      reviewList = [];
      renderReviews();
    }
  });
}

// ─── Form Submit ──────────────────────────────────────────────────────────────
function setupFormSubmit() {
  document.querySelector("#reviewForm").addEventListener("submit", (event) => {
    event.preventDefault();

    let companyName = document.querySelector("#companyName").value.trim();
    let pros = document.querySelector("#pros").value.trim();
    let cons = document.querySelector("#cons").value.trim();
    let rating = parseInt(document.querySelector("#ratingValue").value);

    clearError();

    if (companyName === "") {
      showError("Company name is required.", "companyName");
      return;
    }
    if (pros === "") {
      showError("Please share at least one pro.", "pros");
      return;
    }
    if (cons === "") {
      showError("Please share at least one con.", "cons");
      return;
    }
    if (rating === 0) {
      showError("Please select a rating.");
      return;
    }

    let review = { companyName, pros, cons, rating };

    let submitBtn = document.querySelector("#submitBtn");
    submitBtn.textContent = "Submitting…";
    submitBtn.disabled = true;

    axios
      .post(`${api}`, review)
      .then(() => {
        document.querySelector("#reviewForm").reset();
        selectedRating = 0;
        updateStarUI(0);
        document.querySelector("#ratingValue").value = 0;

        // ✅ auto-search the company you just reviewed so result appears immediately
        let searchInput = document.querySelector("#searchInput");
        searchInput.value = companyName;
        showReviews(companyName);
      })
      .catch((err) => {
        showError("Server error. Could not submit review.");
        console.log(err);
      })
      .finally(() => {
        submitBtn.textContent = "Submit Review";
        submitBtn.disabled = false;
      });
  });
}

// ─── Show error banner ────────────────────────────────────────────────────────
function showError(message, fieldId = null) {
  let old = document.querySelector("form .error-msg");
  if (old) old.remove();

  if (fieldId) {
    let input = document.querySelector(`#${fieldId}`);
    if (input) {
      input.classList.add("invalid");
      input.addEventListener("input", () => input.classList.remove("invalid"), {
        once: true,
      });
    }
  }

  let errorDiv = document.createElement("div");
  errorDiv.className = "error-msg";
  errorDiv.innerHTML = `<span>⚠</span> ${message}`;

  let submitBtn = document.querySelector(".submit-btn");
  submitBtn.parentElement.insertBefore(errorDiv, submitBtn);
}

function clearError() {
  let old = document.querySelector("form .error-msg");
  if (old) old.remove();
}
