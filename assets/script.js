const packageGrid = document.getElementById("packageGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const filters = document.getElementById("filters");
const packageSelect = document.getElementById("packageSelect");
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");
const quoteForm = document.getElementById("quoteForm");
const formNote = document.getElementById("formNote");

let activeFilter = "All";

function runSelfTests() {
  console.assert(Array.isArray(DESTINATIONS), "DESTINATIONS should be an array.");
  console.assert(DESTINATIONS.length >= 40, "Website should include many worldwide destinations.");
  console.assert(DESTINATIONS.every(item => item.city && item.type), "Every destination should have a city and type.");
    console.assert(DESTINATIONS.every(item => typeof item.rating === "number" && item.rating >= 1 && item.rating <= 5), "Ratings should be between 1 and 5.");
  console.assert(DESTINATIONS.some(item => item.tags.includes("Beach")), "At least one package should have a Beach tag.");
  console.assert(DESTINATIONS.filter(item => item.city.toLowerCase().includes("tokyo")).length === 1, "Search should find Tokyo.");
}

function createPackageCard(destination) {
  const tags = destination.tags.map(tag => `<span>${tag}</span>`).join("");

  return `
    <article class="package-card">
      <div class="package-image">
        <img src="${destination.image}" alt="${destination.city}" loading="lazy" />
        <span class="days-badge">${destination.days}</span>
      </div>
      <div class="package-body">
        <div class="package-top">
          <span>${destination.type}</span>
          <span class="rating">★ ${destination.rating}</span>
        </div>
        <h3>${destination.city}</h3>
        <div class="tags">${tags}</div>
        <div class="package-bottom">
          <div class="price">
            <small>Live offer</small>
            <strong>Check price</strong>
          </div>
          <a class="button primary" href="${destination.affiliateLink}" target="_blank" rel="nofollow sponsored noopener noreferrer">Check Latest Deal</a>
        </div>
      </div>
    </article>
  `;
}

function renderPackages() {
  const query = (searchInput?.value || "").trim().toLowerCase();

  const filtered = DESTINATIONS.filter(destination => {
    const searchableText = `${destination.city} ${destination.type} ${destination.tags.join(" ")}`.toLowerCase();
    const matchesSearch = searchableText.includes(query);
    const matchesFilter = activeFilter === "All" || destination.tags.includes(activeFilter);
    return matchesSearch && matchesFilter;
  });

  if (!packageGrid) return;

  packageGrid.innerHTML = filtered.map(createPackageCard).join("");

  if (query && filtered.length === 0) {
    packageGrid.innerHTML = `
      <article class="package-card custom-card">
        <div class="package-body">
          <div class="package-top">
            <span>Custom Destination</span>
            <span class="rating">★ Flexible</span>
          </div>
          <h3>Request a trip to "${query}"</h3>
          <p class="custom-text">This destination is not listed yet, but you can still check available travel deals through our booking partner or request a custom quote.</p>
          <div class="package-bottom">
            <div class="price">
              <small>Live offer</small>
              <strong>Check price</strong>
            </div>
            <a class="button primary" href="${UNIVERSAL_AFFILIATE_LINK}" target="_blank" rel="nofollow sponsored noopener noreferrer">Check Latest Deal</a>
          </div>
        </div>
      </article>
    `;
  }
  if (emptyState) {
    emptyState.style.display = filtered.length ? "none" : "block";
  }
}

function populatePackageSelect() {
  if (!packageSelect) return;
  packageSelect.innerHTML = DESTINATIONS.map(destination => `<option>${destination.city}</option>`).join("");
}

function handleFormSubmit(event) {
  event.preventDefault();

  if (!quoteForm || !formNote) return;

  const formData = new FormData(quoteForm);

  if (!FORM_ENDPOINT) {
    formNote.textContent = "Demo submitted successfully. Add your Formspree endpoint in assets/config.js to receive real booking requests.";
    quoteForm.reset();
    populatePackageSelect();
    return;
  }

  fetch(FORM_ENDPOINT, {
    method: "POST",
    body: formData,
    headers: { "Accept": "application/json" }
  })
    .then(response => {
      if (response.ok) {
        formNote.textContent = "Booking request submitted successfully. We will contact you soon.";
        quoteForm.reset();
        populatePackageSelect();
      } else {
        formNote.textContent = "There was a problem submitting your request. Please try again or contact us directly.";
      }
    })
    .catch(() => {
      formNote.textContent = "Network error. Please try again or contact us directly.";
    });
}

function init() {
  runSelfTests();
  renderPackages();
  populatePackageSelect();

  if (searchInput) {
    searchInput.addEventListener("input", renderPackages);
  }

  if (filters) {
    filters.addEventListener("click", event => {
      if (!event.target.matches(".filter")) return;
      activeFilter = event.target.dataset.filter;

      document.querySelectorAll(".filter").forEach(button => button.classList.remove("active"));
      event.target.classList.add("active");

      renderPackages();
    });
  }

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  if (quoteForm) {
    quoteForm.addEventListener("submit", handleFormSubmit);
  }
}

init();
