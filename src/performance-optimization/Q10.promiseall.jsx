// "In your project, you have a dashboard that needs to display user details, product details, and order details. Currently, you are calling the first API and waiting for its response before calling the second API, and then the third API. This makes the dashboard load slowly. How would you optimize it?"

// Interview answer:

// "I would use Promise.all() to execute independent API calls concurrently instead of waiting for each API to complete one by one. This reduces the total waiting time and improves dashboard loading performance."

// Code example – Sequential API calls:
// Here, each API waits for the previous API to finish.
const users = await getUsers();
const products = await getProducts();
const orders = await getOrders();

// Optimized approach – Promise.all():

const [users, products, orders] = await Promise.all([
  getUsers(),
  getProducts(),
  getOrders(),
]);

// Explanation:
// - All three API calls start concurrently.
// - Promise.all() waits until all three requests succeed.
// - The results are assigned to their respective variables.
// Important interview point:

// If one API fails, Promise.all() rejects. If you want to collect successful results even when another API fails, consider Promise.allSettled().

// Remember: Use Promise.all() when API calls are independent. If one API depends on another API's response, execute them sequentially.
