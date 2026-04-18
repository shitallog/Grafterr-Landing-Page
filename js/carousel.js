export function initCarousel() {
  const track = document.querySelector(".carousel-track");
  const items = document.querySelectorAll(".carousel-item");

  let index = 0;

  document.getElementById("next").onclick = () => {
    if (index < items.length - 1) index++;
    track.style.transform = `translateX(-${index * 320}px)`;
  };

  document.getElementById("prev").onclick = () => {
    if (index > 0) index--;
    track.style.transform = `translateX(-${index * 320}px)`;
  };
}