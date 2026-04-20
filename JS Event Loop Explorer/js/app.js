import { examples } from "./examples.js";
import {
  loadExample,
  nextStep,
  runSimulation,
  resetSimulation,
  pauseSimulation,
  setSpeed,
  speedMultiplier
} from "./simulation.js";

const exampleSelect = document.getElementById("exampleSelect");
const codeInput = document.getElementById("codeInput");
const customBadge = document.getElementById("customBadge");

const runBtn = document.getElementById("runBtn");
const pauseBtn = document.getElementById("pauseBtn");
const stepBtn = document.getElementById("stepBtn");
const resetBtn = document.getElementById("resetBtn");
const speedSelect = document.getElementById("speedSelect");

function updateExample() {
  const key = exampleSelect.value;
  
  if (key === "custom") {
    codeInput.removeAttribute("readonly");
    codeInput.value = `console.log("Start");\n\nsetTimeout(() => {\n  console.log("Timeout");\n}, 0);\n\nconsole.log("End");`;
    customBadge.textContent = "Editable";
    customBadge.classList.add("editable");
  } else {
    codeInput.setAttribute("readonly", "true");
    codeInput.value = examples[key] ? examples[key].code : "";
    customBadge.textContent = "Read-only";
    customBadge.classList.remove("editable");
  }

  loadExample(key, codeInput.value);
  togglePlayPauseUI(false);
}

function togglePlayPauseUI(isPlaying) {
  if (isPlaying) {
    runBtn.style.display = "none";
    pauseBtn.style.display = "flex";
  } else {
    runBtn.style.display = "flex";
    pauseBtn.style.display = "none";
  }
}

// Event Listeners
exampleSelect.addEventListener("change", updateExample);

codeInput.addEventListener("input", () => {
  if (exampleSelect.value === "custom") {
    loadExample("custom", codeInput.value);
    togglePlayPauseUI(false);
  }
});

runBtn.addEventListener("click", () => {
  runSimulation();
  togglePlayPauseUI(true);
});

pauseBtn.addEventListener("click", () => {
  pauseSimulation();
  togglePlayPauseUI(false);
});

stepBtn.addEventListener("click", () => {
  pauseSimulation(); // step pauses autorun
  togglePlayPauseUI(false);
  nextStep();
});

resetBtn.addEventListener("click", () => {
  resetSimulation();
  loadExample(exampleSelect.value, codeInput.value);
  togglePlayPauseUI(false);
});

speedSelect.addEventListener("change", (e) => {
  setSpeed(parseFloat(e.target.value));
});

// Init
updateExample();