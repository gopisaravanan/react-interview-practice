// Q15. CPU-Intensive JavaScript Operations – Web Workers
// Scenario-based question:

// "In your React application, you are processing thousands of records or performing complex calculations. While the calculation is running, the UI freezes and users cannot interact with the application. How would you solve this?"

// Interview answer:

// "I would use Web Workers to handle CPU-intensive operations. They execute JavaScript on a separate thread, preventing heavy calculations from blocking the main UI thread."

// Code example:

// Create calculation.worker.js:

self.onmessage = (event) => {
  const result = event.data.reduce((sum, value) => sum + value, 0);

  self.postMessage(result);
};

const worker = new Worker(new URL('./calculation.worker.js', import.meta.url), {
  type: 'module',
});

worker.postMessage(numbers);

worker.onmessage = (event) => {
  setResult(event.data);
};

// Explanation:
// - new Worker() creates a separate background thread.
// - postMessage() sends data to the worker.
// - self.onmessage receives the data inside the worker.
// - self.postMessage() sends the calculated result back.
// - worker.onmessage receives the result in React.
// Remember: Web Workers keep CPU-intensive calculations away from the main UI thread. They cannot directly manipulate the DOM. In production, also terminate the worker and handle errors.
