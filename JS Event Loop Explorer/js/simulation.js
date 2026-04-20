import { examples } from "./examples.js";
import {
  pushToStack,
  popFromStack,
  addMicrotask,
  addMacrotask,
  addWebAPI,
  moveMicrotaskToStack,
  moveMacrotaskToStack,
  moveWebAPIToMacro,
  moveWebAPIToMicro,
  resetRenderer,
  spinEventLoop,
  displayErrorOverlay
} from "./renderer.js";
import { logOutput, logFlowEvent, resetLogger } from "./logger.js";
import { parseCustomCode } from "./parser.js";

let currentExample = null;
let stepIndex = 0;
let steps = [];
let timeoutId = null;

let isPlaying = false;
let isPaused = false;
export let speedMultiplier = 1;

export function setSpeed(mult) {
  speedMultiplier = mult;
}

export function loadExample(exampleKey, customCode = null) {
  resetRenderer();
  resetLogger();
  stopSimulation();
  
  if (exampleKey === "custom" && customCode) {
    currentExample = parseCustomCode(customCode);
  } else {
    currentExample = examples[exampleKey];
  }
  
  steps = currentExample.steps || [];
  stepIndex = 0;
}

export function nextStep() {
  if (stepIndex >= steps.length) {
    stopSimulation();
    spinEventLoop(false);
    return false;
  }

  spinEventLoop(true);
  const step = steps[stepIndex];
  let delay = 1000 / speedMultiplier; // default action delay

  switch(step.action) {
    case "pushStack":
      pushToStack(step.task, step.type || "stack");
      logFlowEvent(`Call Stack: Push`, step.task, "stack");
      break;

    case "popStack":
      popFromStack();
      logFlowEvent(`Call Stack: Pop`, "Removed top item", "stack");
      break;

    case "addMicroTask":
      addMicrotask(step.task, step.type || "micro");
      logFlowEvent(`Queue: Microtask`, step.task, "micro");
      break;

    case "addMacroTask":
      addMacrotask(step.task, step.type || "macro");
      logFlowEvent(`Queue: Macrotask`, step.task, "macro");
      break;
      
    case "addWebAPI":
      addWebAPI(step.task, step.type || "api");
      logFlowEvent(`Web API: Register`, step.task, "info");
      break;

    case "moveMicroToStack":
      moveMicrotaskToStack();
      logFlowEvent(`Event Loop: Moved Microtask`, "To Call Stack", "micro");
      delay = 1400 / speedMultiplier; // slightly longer to let animation finish
      break;

    case "moveMacroToStack":
      moveMacrotaskToStack();
      logFlowEvent(`Event Loop: Moved Macrotask`, "To Call Stack", "macro");
      delay = 1400 / speedMultiplier;
      break;
      
    case "moveWebAPIToMacro":
      moveWebAPIToMacro(step.taskId, step.newTask);
      logFlowEvent(`Web API: Triggered`, "Moved callback to Macrotask Queue", "macro");
      delay = 1200 / speedMultiplier;
      break;
      
    case "moveWebAPIToMicro":
      moveWebAPIToMicro(step.taskId, step.newTask);
      logFlowEvent(`Web API: Triggered`, "Moved callback to Microtask Queue", "micro");
      delay = 1200 / speedMultiplier;
      break;

    case "logOutput":
      logOutput(step.msg);
      logFlowEvent(`Output: Console`, step.msg, "info");
      delay = 600 / speedMultiplier;
      break;
      
    case "showError":
      displayErrorOverlay(step.title, step.desc);
      stopSimulation();
      return false;
  }

  stepIndex++;
  return delay;
}

export function runSimulation() {
  if (isPlaying && !isPaused) return; // already running
  
  if (stepIndex >= steps.length) {
    // If finished, restart from 0 implicitly
    stepIndex = 0;
    resetRenderer();
    resetLogger();
  }

  isPlaying = true;
  isPaused = false;
  
  const loop = () => {
    if (!isPlaying || isPaused) return;
    
    let delay = nextStep();
    if (delay !== false) {
      timeoutId = setTimeout(loop, delay);
    }
  };
  
  loop();
}

export function pauseSimulation() {
  if (isPlaying) {
    isPaused = true;
    spinEventLoop(false);
    clearTimeout(timeoutId);
  }
}

export function stopSimulation() {
  isPlaying = false;
  isPaused = false;
  spinEventLoop(false);
  clearTimeout(timeoutId);
}

export function resetSimulation() {
  stopSimulation();
  stepIndex = 0;
  resetRenderer();
  resetLogger();
}