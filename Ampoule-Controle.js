const img = document.querySelectorAll("img");
const button = document.querySelector("button");

let stateAmpoule = false;
button.addEventListener("click", () => {
  if (!stateAmpoule) {
    for (const item of img) {
      item.src = "Screenshot_20251207-091105.jpg";
      button.style.background = "green";
      button.innerText = "On";
    }
    stateAmpoule = true;
  } else {
    for (const item of img) {
      item.src = "lampOff.jpg";
      button.innerText = "Off";
      button.style.background = " rgb(241, 6, 6)";
    }
    stateAmpoule = false;
  }
});
