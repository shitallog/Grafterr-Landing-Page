const delay = (ms) => new Promise(res => setTimeout(res, ms));

async function fetchData() {
  await delay(1200);

  const res = await fetch("./data/content.json");

  if (!res.ok) {
    throw new Error("Failed to load data");
  }

  return res.json();
}

export const api = {
  async getHeroContent() {
    const data = await fetchData();
    return data.hero;
  },

  async getFeaturesContent() {
    const data = await fetchData();
    return data.features;
  }
};