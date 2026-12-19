"use strict";

const menuButton = document.querySelector(".menu-toggle");
const navigationList = document.querySelector(".navigation-list");

if (menuButton && navigationList) {
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Buka menu navigasi");
    navigationList.classList.remove("is-open");
  };

  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    menuButton.setAttribute(
      "aria-label",
      isExpanded ? "Buka menu navigasi" : "Tutup menu navigasi"
    );
    navigationList.classList.toggle("is-open", !isExpanded);
  });

  navigationList.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

const welcomePopup = document.querySelector("#welcome-popup");

if (welcomePopup) {
  const closeButton = welcomePopup.querySelector(".welcome-popup-close");
  const actionButton = welcomePopup.querySelector(".welcome-popup-action");
  let previousFocus = null;

  const closeWelcomePopup = () => {
    welcomePopup.hidden = true;
    document.body.classList.remove("welcome-popup-open");

    try {
      localStorage.setItem("portfolioWelcomePopupSeen", "true");
    } catch (error) {
      // The popup can still be closed if browser storage is unavailable.
    }

    if (previousFocus instanceof HTMLElement) {
      previousFocus.focus();
    }
  };

  let hasSeenWelcomePopup = false;

  try {
    hasSeenWelcomePopup =
      localStorage.getItem("portfolioWelcomePopupSeen") === "true";
  } catch (error) {
    hasSeenWelcomePopup = false;
  }

  if (!hasSeenWelcomePopup) {
    previousFocus = document.activeElement;
    welcomePopup.hidden = false;
    document.body.classList.add("welcome-popup-open");

    if (closeButton instanceof HTMLButtonElement) {
      closeButton.focus();
    }
  }

  if (closeButton instanceof HTMLButtonElement) {
    closeButton.addEventListener("click", closeWelcomePopup);
  }

  if (actionButton instanceof HTMLButtonElement) {
    actionButton.addEventListener("click", closeWelcomePopup);
  }

  welcomePopup.addEventListener("click", (event) => {
    if (event.target === welcomePopup) {
      closeWelcomePopup();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !welcomePopup.hidden) {
      closeWelcomePopup();
    }
  });
}
