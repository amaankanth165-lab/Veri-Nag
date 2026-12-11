const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

// Toggle the mobile navigation menu.
menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute(
    "aria-label",
    isOpen ? "Close menu" : "Open menu"
  );
});

// Close the menu after choosing a navigation link.
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
  });
});

// Seasonal information shown in the interactive season panel.
const seasons = {
  spring: {
    months: "March — May",
    description: "Blooming flowers, mild weather, and green landscapes."
  },
  summer: {
    months: "June — August",
    description: "Pleasant temperatures and ideal sightseeing conditions."
  },
  autumn: {
    months: "September — November",
    description: "Golden landscapes and clear mountain views."
  },
  winter: {
    months: "December — February",
    description: "Cold weather, snowfall, and fewer visitors."
  }
};

const seasonTabs = document.querySelectorAll(".season-tab");
const seasonMonths = document.getElementById("season-months");
const seasonDescription = document.getElementById("season-description");

seasonTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    seasonTabs.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });

    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    const selectedSeason = seasons[tab.dataset.season];

    seasonMonths.textContent = selectedSeason.months;
    seasonDescription.textContent = selectedSeason.description;
  });
});