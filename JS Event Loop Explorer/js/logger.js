const outputConsole = document.getElementById("outputConsole");
const flowTimeline = document.getElementById("flowTimeline");

let outputStep = 1;
let flowStep = 1;

export function logOutput(message) {
  const line = document.createElement("div");
  line.className = "term-line";
  line.textContent = `> ${message}`;
  outputConsole.appendChild(line);
  outputConsole.scrollTop = outputConsole.scrollHeight;
  outputStep++;
}

export function logFlowEvent(title, desc, type) {
  const node = document.createElement("div");
  node.className = "flow-node";

  const indicator = document.createElement("div");
  indicator.className = `node-indicator ${type}`;

  const content = document.createElement("div");
  content.className = "node-content";

  const titleEl = document.createElement("div");
  titleEl.className = "node-title";
  titleEl.textContent = `${flowStep}. ${title}`;

  const descEl = document.createElement("div");
  descEl.className = "node-desc";
  descEl.textContent = desc;

  content.appendChild(titleEl);
  content.appendChild(descEl);

  node.appendChild(indicator);
  node.appendChild(content);

  flowTimeline.appendChild(node);
  flowTimeline.scrollTop = flowTimeline.scrollHeight;

  flowStep++;
}

export function resetLogger() {
  outputConsole.innerHTML = "";
  flowTimeline.innerHTML = "";
  outputStep = 1;
  flowStep = 1;
}