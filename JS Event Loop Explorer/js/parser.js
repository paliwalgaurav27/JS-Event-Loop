export function parseCustomCode(code) {
  // A very basic and rudimentary regex-based parser
  // to convert strings of JS into simulation steps.
  // Real parsing would require an AST like Esprima/Babel.
  
  const steps = [];
  const lines = code.split('\n').map(l => l.trim()).filter(l => l);

  let hasBlocking = false;
  let hasPromise = false;
  let hasTimeout = false;

  for (const line of lines) {
    if (line.includes('while') && line.includes('true')) {
       hasBlocking = true;
       steps.push({ action: "pushStack", task: "while(true) { ... }", type: "stack" });
       steps.push({ action: "showError", title: "Event Loop Blocked", desc: "A synchronous operation is blocking the main thread."});
       break;
    }
    
    if (line.match(/console\.log\((['"`])(.*)\1\)/)) {
      const match = line.match(/console\.log\((['"`])(.*)\1\)/);
      const msg = match[2];
      steps.push({ action: "pushStack", task: `console.log('${msg}')`, type: "stack" });
      steps.push({ action: "logOutput", msg });
      steps.push({ action: "popStack" });
    }
    else if (line.match(/setTimeout/)) {
      hasTimeout = true;
      steps.push({ action: "pushStack", task: "setTimeout()", type: "stack" });
      steps.push({ action: "addWebAPI", task: "Timer()", type: "api", callback: "Timeout Callback" });
      steps.push({ action: "popStack" });
    }
    else if (line.match(/Promise/)) {
      hasPromise = true;
      steps.push({ action: "pushStack", task: "Promise setup", type: "stack" });
      steps.push({ action: "addMicroTask", task: "Promise Callback", type: "micro" });
      steps.push({ action: "popStack" });
    }
    else {
      steps.push({ action: "pushStack", task: line, type: "stack" });
      steps.push({ action: "popStack" });
    }
  }

  // After sync code is done, resolve web apis and promises
  if (!hasBlocking) {
    if (hasTimeout) {
      steps.push({ action: "moveWebAPIToMacro", taskId: "Timer()", newTask: "Timeout Callback" });
    }
    
    if (hasPromise) {
      steps.push({ action: "moveMicroToStack" });
      steps.push({ action: "logOutput", msg: "Promise resolved" });
      steps.push({ action: "popStack" });
    }
    
    if (hasTimeout) {
      steps.push({ action: "moveMacroToStack" });
      steps.push({ action: "logOutput", msg: "Timeout executed" });
      steps.push({ action: "popStack" });
    }
  }

  return {
    name: "Custom Code",
    code: code,
    steps: steps
  };
}
