export function renderHero(data) {
  return `
    <h1 class="hero-title">
      We are a modern 
      <span class="gradient-text">technology provider</span>
    </h1>
    <p>${data.subtitle}</p>
    <button class="btn">${data.cta}</button>
  `;
}

export function renderFeatures(data) {
  return `
    <h2>${data.title}</h2>
    <p>${data.subtitle}</p>

    <div class="carousel">
      <button id="prev">⬅</button>
      
      <div class="carousel-track">
        ${data.products.map(p => `
          <div class="card carousel-item">
            <img src="${p.image}" width="100">
            <h3>${p.name}</h3>
          </div>
        `).join("")}
      </div>

      <button id="next">➡</button>
    </div>
  `;
}
