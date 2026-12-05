//your code here
const tiles = document.getElementById("tiles");
const resetBtn = document.getElementById("reset");
const verifyBtn = document.getElementById("verify");
const para = document.getElementById("para");

let selected = [];
let verified = false;

// Five unique images plus one random duplicate
const images = ["img1", "img2", "img3", "img4", "img5"];
images.push(images[Math.floor(Math.random() * images.length)]);

// Shuffle (Fisher-Yates)
for (let i = images.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [images[i], images[j]] = [images[j], images[i]];
}

images.forEach((name) => {
  const img = document.createElement("img");
  img.className = name;
  img.dataset.type = name;

  img.addEventListener("click", () => {
    // Ignore clicks after verifying, and repeat clicks on the same tile
    if (verified || selected.includes(img)) return;

    selected.push(img);
    img.classList.add("selected");

    resetBtn.style.display = "inline-block";
    verifyBtn.style.display = selected.length === 2 ? "inline-block" : "none";
  });

  tiles.appendChild(img);
});

verifyBtn.addEventListener("click", () => {
  verified = true;
  verifyBtn.style.display = "none";

  para.textContent =
    selected[0].dataset.type === selected[1].dataset.type
      ? "You are a human. Congratulations!"
      : "We can't verify you as a human. You selected the non-identical tiles.";
});

resetBtn.addEventListener("click", () => {
  selected.forEach((img) => img.classList.remove("selected"));
  selected = [];
  verified = false;

  para.textContent = "";
  resetBtn.style.display = "none";
  verifyBtn.style.display = "none";
});