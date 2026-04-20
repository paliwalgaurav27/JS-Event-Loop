const callStack = document.getElementById("callStack");
const webApiQueue = document.getElementById("webApiQueue");
const microtaskQueue = document.getElementById("microtaskQueue");
const macrotaskQueue = document.getElementById("macrotaskQueue");
const eventLoopRing = document.getElementById("eventLoopRing").parentElement;
const loopStatus = document.getElementById("loopStatus");

let taskIdCounter = 0;

export function createTaskCard(label, type) {
  const card = document.createElement("div");
  card.className = `task-card color-${type}`;
  card.textContent = label;
  card.id = `task-${taskIdCounter++}`;
  return card;
}

export function pushToStack(label, type="stack") {
  const card = createTaskCard(label, type);
  callStack.appendChild(card);
  return card;
}

export function popFromStack() {
  if (callStack.lastChild) {
    const card = callStack.lastChild;
    card.classList.add("fade-out");
    setTimeout(() => {
      if (callStack.contains(card)) {
        callStack.removeChild(card);
      }
    }, 300);
  }
}

export function addWebAPI(label, type="api") {
  const card = createTaskCard(label, type);
  webApiQueue.appendChild(card);
  return card.id;
}

export function addMicrotask(label, type="micro") {
  const card = createTaskCard(label, type);
  microtaskQueue.appendChild(card);
  return card.id;
}

export function addMacrotask(label, type="macro") {
  const card = createTaskCard(label, type);
  macrotaskQueue.appendChild(card);
  return card.id;
}

export function moveWebAPIToMacro(taskId, newTaskLabel) {
  // simulate WebAPI finishing and putting callback in macrotask queue
  if (webApiQueue.firstChild) {
    const oldCard = webApiQueue.firstChild; // taking first available logically for simplified vis
    oldCard.classList.add("fade-out");
    setTimeout(() => {
      if (webApiQueue.contains(oldCard)) {
         webApiQueue.removeChild(oldCard);
      }
      addMacrotask(newTaskLabel, "macro");
    }, 300);
  }
}

export function moveWebAPIToMicro(taskId, newTaskLabel) {
  if (webApiQueue.firstChild) {
    const oldCard = webApiQueue.firstChild;
    oldCard.classList.add("fade-out");
    setTimeout(() => {
      if (webApiQueue.contains(oldCard)) {
         webApiQueue.removeChild(oldCard);
      }
      addMicrotask(newTaskLabel, "micro");
    }, 300);
  }
}

export function moveMicrotaskToStack() {
  if (!microtaskQueue.firstChild) return;
  const card = microtaskQueue.firstChild;
  card.classList.add("fade-out");
  setTimeout(() => {
    if (microtaskQueue.contains(card)) {
      microtaskQueue.removeChild(card);
    }
    pushToStack(card.textContent, "micro");
  }, 300);
}

export function moveMacrotaskToStack() {
  if (!macrotaskQueue.firstChild) return;
  const card = macrotaskQueue.firstChild;
  card.classList.add("fade-out");
  setTimeout(() => {
    if(macrotaskQueue.contains(card)) {
      macrotaskQueue.removeChild(card);
    }
    pushToStack(card.textContent, "macro");
  }, 300);
}

export function resetRenderer() {
  callStack.innerHTML = "";
  webApiQueue.innerHTML = "";
  microtaskQueue.innerHTML = "";
  macrotaskQueue.innerHTML = "";
  eventLoopRing.classList.remove("active");
  loopStatus.textContent = "Idle...";
  loopStatus.className = "status-msg";
}

export function spinEventLoop(isActive = true) {
  if (isActive) {
    eventLoopRing.classList.add("active");
    loopStatus.textContent = "Checking Queues...";
    loopStatus.classList.add("status-active");
  } else {
    eventLoopRing.classList.remove("active");
    loopStatus.textContent = "Idle...";
    loopStatus.classList.remove("status-active");
  }
}

export function displayErrorOverlay(title, description) {
  const overlay = document.getElementById("errorOverlay");
  document.getElementById("errorTitle").textContent = title;
  document.getElementById("errorDescription").textContent = description;
  overlay.classList.remove("hidden");
  
  document.getElementById("dismissErrorBtn").onclick = () => {
    overlay.classList.add("hidden");
  };
}