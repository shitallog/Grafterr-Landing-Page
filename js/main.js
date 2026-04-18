import { api } from "./api.js";
import { renderHero, renderFeatures } from "./components.js";
import { initCarousel } from "./carousel.js";

const heroContainer = document.querySelector(".hero-content");
const featuresContainer = document.querySelector(".features-content");

async function init() {
  try {
    heroContainer.innerHTML = "Loading...";
    featuresContainer.innerHTML = "Loading...";

    const hero = await api.getHeroContent();
    const features = await api.getFeaturesContent();

    heroContainer.innerHTML = renderHero(hero);
    featuresContainer.innerHTML = renderFeatures(features);

    initCarousel();

  } catch (err) {
    heroContainer.innerHTML = `
      <p>Error loading data</p>
      <button onclick="location.reload()">Retry</button>
    `;
  }
}

init();