export const examples = {
  sync: {
    name: "Synchronous Flow",
    code: `console.log("A");\nconsole.log("B");\nconsole.log("C");`,
    steps: [
      { action: "pushStack", task: "console.log('A')", type: "stack" },
      { action: "logOutput", msg: "A" },
      { action: "popStack" },
      { action: "pushStack", task: "console.log('B')", type: "stack" },
      { action: "logOutput", msg: "B" },
      { action: "popStack" },
      { action: "pushStack", task: "console.log('C')", type: "stack" },
      { action: "logOutput", msg: "C" },
      { action: "popStack" }
    ]
  },

  timeout: {
    name: "setTimeout (Basic)",
    code: `console.log("Start");\n\nsetTimeout(() => {\n  console.log("Timeout callback");\n}, 0);\n\nconsole.log("End");`,
    steps: [
      { action: "pushStack", task: "console.log('Start')", type: "stack" },
      { action: "logOutput", msg: "Start" },
      { action: "popStack" },
      { action: "pushStack", task: "setTimeout()", type: "stack" },
      { action: "addWebAPI", task: "Timer(0ms)", type: "api", callback: "console.log('Timeout callback')" },
      { action: "popStack" },
      { action: "pushStack", task: "console.log('End')", type: "stack" },
      { action: "logOutput", msg: "End" },
      { action: "popStack" },
      { action: "moveWebAPIToMacro", taskId: "Timer(0ms)", newTask: "console.log('Timeout callback')" },
      { action: "moveMacroToStack" },
      { action: "logOutput", msg: "Timeout callback" },
      { action: "popStack" }
    ]
  },

  timeout_diff: {
    name: "setTimeout (Diff Delays)",
    code: `setTimeout(() => console.log("A"), 100);\nsetTimeout(() => console.log("B"), 0);\nconsole.log("Start");`,
    steps: [
      { action: "pushStack", task: "setTimeout(A, 100)", type: "stack" },
      { action: "addWebAPI", task: "Timer(A, 100ms)", type: "api", callback: "console.log('A')" },
      { action: "popStack" },
      { action: "pushStack", task: "setTimeout(B, 0)", type: "stack" },
      { action: "addWebAPI", task: "Timer(B, 0ms)", type: "api", callback: "console.log('B')" },
      { action: "popStack" },
      { action: "pushStack", task: "console.log('Start')", type: "stack" },
      { action: "logOutput", msg: "Start" },
      { action: "popStack" },
      { action: "moveWebAPIToMacro", taskId: "Timer(B, 0ms)", newTask: "console.log('B')" },
      { action: "moveMacroToStack" },
      { action: "logOutput", msg: "B" },
      { action: "popStack" },
      { action: "moveWebAPIToMacro", taskId: "Timer(A, 100ms)", newTask: "console.log('A')" },
      { action: "moveMacroToStack" },
      { action: "logOutput", msg: "A" },
      { action: "popStack" }
    ]
  },

  promise: {
    name: "Promises (Microtasks)",
    code: `console.log("Start");\n\nPromise.resolve().then(() => {\n  console.log("Promise!");\n});\n\nconsole.log("End");`,
    steps: [
      { action: "pushStack", task: "console.log('Start')", type: "stack" },
      { action: "logOutput", msg: "Start" },
      { action: "popStack" },
      { action: "pushStack", task: "Promise.resolve()", type: "stack" },
      { action: "popStack" },
      { action: "pushStack", task: ".then()", type: "stack" },
      { action: "addMicroTask", task: "console.log('Promise!')", type: "micro" },
      { action: "popStack" },
      { action: "pushStack", task: "console.log('End')", type: "stack" },
      { action: "logOutput", msg: "End" },
      { action: "popStack" },
      { action: "moveMicroToStack" },
      { action: "logOutput", msg: "Promise!" },
      { action: "popStack" }
    ]
  },

  promise_timeout: {
    name: "Promises & setTimeout",
    code: `setTimeout(() => console.log("Timeout"), 0);\n\nPromise.resolve().then(() => console.log("Promise"));\n\nconsole.log("Sync");`,
    steps: [
      { action: "pushStack", task: "setTimeout()", type: "stack" },
      { action: "addWebAPI", task: "Timer(0ms)", type: "api", callback: "console.log('Timeout')" },
      { action: "popStack" },
      { action: "pushStack", task: "Promise.resolve().then()", type: "stack" },
      { action: "addMicroTask", task: "console.log('Promise')", type: "micro" },
      { action: "popStack" },
      { action: "pushStack", task: "console.log('Sync')", type: "stack" },
      { action: "logOutput", msg: "Sync" },
      { action: "popStack" },
      { action: "moveWebAPIToMacro", taskId: "Timer(0ms)", newTask: "console.log('Timeout')" },
      { action: "moveMicroToStack" },
      { action: "logOutput", msg: "Promise" },
      { action: "popStack" },
      { action: "moveMacroToStack" },
      { action: "logOutput", msg: "Timeout" },
      { action: "popStack" }
    ]
  },

  async_await: {
    name: "Async / Await",
    code: `async function foo() {\n  console.log("A");\n  await Promise.resolve();\n  console.log("B");\n}\n\nfoo();\nconsole.log("C");`,
    steps: [
      { action: "pushStack", task: "foo()", type: "stack" },
      { action: "pushStack", task: "console.log('A')", type: "stack" },
      { action: "logOutput", msg: "A" },
      { action: "popStack" },
      { action: "pushStack", task: "await Promise.resolve()", type: "stack" },
      { action: "addMicroTask", task: "foo() resumption (log B)", type: "micro" },
      { action: "popStack" },
      { action: "popStack" },
      { action: "pushStack", task: "console.log('C')", type: "stack" },
      { action: "logOutput", msg: "C" },
      { action: "popStack" },
      { action: "moveMicroToStack" },
      { action: "pushStack", task: "console.log('B')", type: "stack" },
      { action: "logOutput", msg: "B" },
      { action: "popStack" },
      { action: "popStack" }
    ]
  },

  nested_timeout: {
    name: "Nested setTimeout",
    code: `setTimeout(() => {\n  console.log("A");\n  setTimeout(() => console.log("B"), 0);\n}, 0);`,
    steps: [
      { action: "pushStack", task: "setTimeout(A)", type: "stack" },
      { action: "addWebAPI", task: "Timer(A)", type: "api", callback: "console.log('A') + setT(B)" },
      { action: "popStack" },
      { action: "moveWebAPIToMacro", taskId: "Timer(A)", newTask: "console.log('A') + setT(B)" },
      { action: "moveMacroToStack" },
      { action: "pushStack", task: "console.log('A')", type: "stack" },
      { action: "logOutput", msg: "A" },
      { action: "popStack" },
      { action: "pushStack", task: "setTimeout(B)", type: "stack" },
      { action: "addWebAPI", task: "Timer(B)", type: "api", callback: "console.log('B')" },
      { action: "popStack" },
      { action: "popStack" },
      { action: "moveWebAPIToMacro", taskId: "Timer(B)", newTask: "console.log('B')" },
      { action: "moveMacroToStack" },
      { action: "logOutput", msg: "B" },
      { action: "popStack" }
    ]
  },

  starvation: {
    name: "Starvation",
    code: `setTimeout(() => console.log("Timeout"), 0);\n\nfunction loop() {\n  Promise.resolve().then(loop);\n}\nloop();`,
    steps: [
      { action: "pushStack", task: "setTimeout()", type: "stack" },
      { action: "addWebAPI", task: "Timer(0ms)", type: "api", callback: "console.log('Timeout')" },
      { action: "popStack" },
      { action: "pushStack", task: "loop()", type: "stack" },
      { action: "pushStack", task: "Promise.resolve().then()", type: "stack" },
      { action: "addMicroTask", task: "loop()", type: "micro" },
      { action: "popStack" },
      { action: "popStack" },
      { action: "moveWebAPIToMacro", taskId: "Timer(0ms)", newTask: "console.log('Timeout')" },
      { action: "moveMicroToStack" },
      { action: "pushStack", task: "Promise.resolve().then()", type: "stack" },
      { action: "addMicroTask", task: "loop()", type: "micro" },
      { action: "popStack" },
      { action: "popStack" },
      { action: "moveMicroToStack" },
      { action: "pushStack", task: "Promise.resolve().then()", type: "stack" },
      { action: "addMicroTask", task: "loop()", type: "micro" },
      { action: "popStack" },
      { action: "popStack" },
      { action: "showError", title: "Microtask Starvation", desc: "The Event Loop is continuously processing microtasks. Macrotasks (like UI rendering and setTimeout) will never execute!"}
    ]
  },

  blocking: {
    name: "Blocking Sync",
    code: `console.log("Start");\n\nwhile(true) {\n  // infinite loop\n}\n\nconsole.log("End");`,
    steps: [
      { action: "pushStack", task: "console.log('Start')", type: "stack" },
      { action: "logOutput", msg: "Start" },
      { action: "popStack" },
      { action: "pushStack", task: "while(true) { ... }", type: "stack" },
      { action: "showError", title: "Event Loop Blocked", desc: "A synchronous operation is taking too long or looping infinitely. The browser is frozen!"}
    ]
  }
};