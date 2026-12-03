# 1. Application Running Slowly

### Interview Question

Your React application is running slowly. How will you identify and fix the performance issue?

### Scenario

Imagine you have a dashboard containing multiple components, API calls, tables, charts, and forms. Users complain that the application is slow.

### Problem

We don't know which part is causing the performance issue.

Possible reasons:

- Unnecessary component re-renders.
- Large API responses.
- Expensive JavaScript calculations.
- Too many DOM elements.
- Large bundle size.
- Unoptimized images.

### Simple Explanation

First, we need to identify the actual bottleneck.

We shouldn't blindly use `useMemo`, `useCallback`, or `React.memo`.

### Recommended Solution

1. React DevTools Profiler – Identify unnecessary component renders.
2. Chrome Performance tab – Identify expensive JavaScript execution.
3. Network tab – Check API response times and payload sizes.
4. Lighthouse – Analyze overall page performance.
5. Apply optimization based on the identified problem.

### Important Tools

- React DevTools Profiler
- Chrome DevTools
- Lighthouse

### Why This Approach?

Optimization should solve an actual performance problem. Unnecessary memoization can make code more complicated without providing meaningful benefits.

### Interview Answer

"I would first identify the performance bottleneck using React DevTools Profiler and Chrome DevTools. Based on the findings, I would optimize unnecessary re-renders, API calls, expensive calculations, or large component rendering."

### Practice Task

- [ ] Create a dashboard with five components.
- [ ] Identify which components re-render.
- [ ] Use React Profiler to investigate.
- [ ] Optimize only the components that need it.

---

# 2. Unnecessary Child Component Re-renders

### Interview Question

You have one parent component and five child components. Whenever the parent state changes, all five child components are re-rendering. How will you prevent unnecessary re-renders?

### Scenario

A dashboard has:

- Navbar
- Sidebar
- UserProfile
- ProductList
- Footer

When the user updates a counter in the parent component, all children execute their rendering logic again.

### Problem

By default, when a parent component re-renders, React also considers its child components for rendering.

### Simple Explanation

If a child component receives the same props, we can use `React.memo()` to skip unnecessary re-renders.

### Recommended Solution

Use `React.memo()`.

```jsx
import React from 'react';

const UserProfile = React.memo(({ name }) => {
  console.log('UserProfile rendered');

  return <h2>{name}</h2>;
});

export default UserProfile;
```

### Why This Approach?

React.memo performs shallow comparison of props.

If the props are unchanged, React can reuse the previous rendered result.

### When Not to Use?

- When the component is very simple.
- When props change frequently.
- When memoization doesn't provide measurable benefits.

Remember: React.memo does not prevent renders caused by the component's own state or consumed context changing.

### Interview Answer

"I would use React.memo to memoize child components. It performs shallow comparison of props and prevents unnecessary re-renders when the props haven't changed."

### Practice Task

- [ ] Create a parent component.
- [ ] Create five child components.
- [ ] Add a counter in the parent.
- [ ] Observe child renders.
- [ ] Apply React.memo.
- [ ] Compare the results.

---

# 3. Rendering 10,000 Records

### Interview Question

You have a table containing 10,000 records. Rendering all records makes the UI slow. How will you optimize it?

### Scenario

Imagine an admin dashboard displaying 10,000 employee records.

When users open the page, the browser becomes slow because all rows are rendered simultaneously.

### Problem

Rendering too many DOM elements increases browser rendering and layout work.

### Simple Explanation

Instead of rendering all 10,000 records, we render only the records currently visible on the screen.

This technique is called **Virtualization** or **Windowing**.

### Recommended Solution

Use libraries such as:

- TanStack Virtual
- React Window

### Example

Without virtualization:

```jsx
{
  users.map((user) => <UserRow key={user.id} user={user} />);
}
```

With virtualization, only visible rows and a small buffer are rendered.

### Why This Approach?

It reduces the number of DOM elements and improves scrolling and rendering performance.

### When Not to Use?

- Small lists containing only a few records.
- Lists where all items must remain visible simultaneously.
- When simpler pagination is more suitable.

### Interview Answer

"I would implement list virtualization using TanStack Virtual. Instead of rendering all 10,000 records, it renders only the visible records and a small buffer. This reduces DOM nodes and improves UI performance."

### Practice Task

- [ ] Generate 10,000 employee records.
- [ ] Render them using map().
- [ ] Observe the performance.
- [ ] Implement virtualization.
- [ ] Compare both implementations.

---

# 4. useCallback vs React.memo

### Interview Question

You are passing a function from a parent component to a child component. Every time the parent renders, the child also renders. How will you optimize it?

### Scenario

A parent component passes a button click handler to a child component.

Whenever the parent state changes, a new function reference is created.

### Problem

JavaScript creates a new function reference whenever the parent component executes again.

Even if the function logic is identical, the reference is different.

### Simple Explanation

We can use:

- useCallback – To maintain a function reference between renders.
- React.memo – To prevent unnecessary child component re-renders.

### Recommended Solution

```jsx
import { useCallback, useState } from 'react';

function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log('Button clicked');
  }, []);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>

      <Child onClick={handleClick} />
    </>
  );
}
```

Child component:

```jsx
import React from 'react';

const Child = React.memo(({ onClick }) => {
  console.log('Child rendered');

  return <button onClick={onClick}>Click</button>;
});

export default Child;
```

### Why This Approach?

useCallback maintains the same function reference while its dependencies remain unchanged.

React.memo can then recognize that the child's props haven't changed.

### When Not to Use?

- When the child isn't memoized and no other optimization requires a stable reference.
- When the function is inexpensive and unnecessary memoization adds complexity.
- When dependencies change on every render anyway.

### Interview Answer

"I would use useCallback to maintain a stable function reference and React.memo to memoize the child component. Together, they can prevent unnecessary child re-renders."

### Practice Task

- [ ] Create a parent and child component.
- [ ] Pass a function as a prop.
- [ ] Observe child re-renders.
- [ ] Apply useCallback.
- [ ] Apply React.memo.
- [ ] Test what happens when dependencies change.

---

# 5. Expensive Calculations

### Interview Question

You have an expensive calculation inside a component. It executes every time the component renders. How will you optimize it?

### Scenario

Imagine an application calculating the total price of 10,000 products.

Whenever the user updates an unrelated state, the calculation executes again.

### Problem

Unnecessary repeated calculations can affect performance.

### Simple Explanation

We can use `useMemo()` to cache the calculated result.

It recalculates the value when its dependencies change.

### Recommended Solution

```jsx
import { useMemo } from 'react';

const total = useMemo(() => {
  return products.reduce((sum, product) => sum + product.price, 0);
}, [products]);
```

### Why This Approach?

The calculation doesn't need to execute again if the products array remains unchanged.

### When Not to Use?

- Simple calculations such as addition.
- Calculations that are already inexpensive.
- When the dependencies change on every render.

### Interview Answer

"I would use useMemo to memoize the calculated value. It prevents expensive calculations from executing unnecessarily when the dependencies haven't changed."

### Practice Task

- [ ] Create an array containing 10,000 products.
- [ ] Calculate the total price.
- [ ] Add an unrelated counter state.
- [ ] Observe the calculation.
- [ ] Apply useMemo.
- [ ] Compare the behavior.

---

# 6. Search API Called on Every Keystroke

### Interview Question

You have a search input. Every time the user types a character, an API is called. How will you optimize it?

### Scenario

The user searches for "React".

Without optimization, the application may make five API requests:

- R
- Re
- Rea
- Reac
- React

### Problem

Too many unnecessary API calls can increase server load and network traffic.

### Simple Explanation

Instead of calling the API after every keystroke, we wait until the user stops typing for a certain amount of time.

This is called **Debouncing**.

### Recommended Solution

```jsx
useEffect(() => {
  const timer = setTimeout(() => {
    fetchUsers(search);
  }, 500);

  return () => clearTimeout(timer);
}, [search]);
```

### Why This Approach?

The API executes only after the user stops typing for 500 milliseconds.

The cleanup function cancels the previous timer when the search value changes.

### When Not to Use?

- When immediate responses are required.
- When every individual event must be processed.
- When throttling is more appropriate for continuous events.

### Interview Answer

"I would implement debouncing. It delays the API call until the user stops typing for a specific duration, reducing unnecessary API requests."

### Practice Task

- [ ] Create a search input.
- [ ] Call an API on every keystroke.
- [ ] Implement debouncing.
- [ ] Test with a 500ms delay.
- [ ] Observe the number of API requests.

---

# 7. Dashboard Initial Loading Is Slow

### Interview Question

Your dashboard contains five different modules. When users navigate to the dashboard, all modules load together, making the initial page slow. How will you solve this?

### Scenario

A dashboard contains:

- Analytics
- Reports
- Employees
- Notifications
- Settings

All modules are imported and loaded immediately.

### Problem

The initial JavaScript bundle becomes large, increasing the initial loading time.

### Simple Explanation

We don't need to load every component immediately.

We can load components only when required.

This is called **Lazy Loading**.

### Recommended Solution

Use React.lazy() and Suspense.

```jsx
import { lazy, Suspense } from 'react';

const Reports = lazy(() => import('./Reports'));

function Dashboard() {
  return (
    <Suspense fallback={<p>Loading reports...</p>}>
      <Reports />
    </Suspense>
  );
}

export default Dashboard;
```

### Why This Approach?

Lazy loading separates component code into chunks and loads the component when it is rendered.

### When Not to Use?

- Very small components.
- Components needed immediately on initial load.
- When excessive code splitting creates unnecessary network requests.

### Interview Answer

"I would implement lazy loading and code splitting using React.lazy and Suspense. This reduces the initial JavaScript bundle size and loads components only when they are needed."

### Practice Task

- [ ] Create five dashboard modules.
- [ ] Import them normally.
- [ ] Implement lazy loading.
- [ ] Check the Network tab.
- [ ] Compare JavaScript bundle loading.

---

# 8. API Race Conditions

### Interview Question

You are fetching data from an API. Sometimes the previous API response overwrites the latest response. How will you handle this?

### Scenario

A user searches for:

1. React
2. React developer

The first request takes 3 seconds, but the second request takes 1 second.

The second response arrives first, followed by the older response.

### Problem

The older API response can overwrite the latest search results.

This is called a race condition.

### Simple Explanation

We need to cancel the previous request when a new search request starts.

### Recommended Solution

Use AbortController.

```jsx
useEffect(() => {
  const controller = new AbortController();

  const fetchData = async () => {
    try {
      const response = await fetch(`/api/users?search=${search}`, {
        signal: controller.signal,
      });

      const data = await response.json();

      setUsers(data);
    } catch (error) {
      if (error.name !== 'AbortError') {
        console.error(error);
      }
    }
  };

  fetchData();

  return () => controller.abort();
}, [search]);
```

### Why This Approach?

When the search value changes, the previous effect cleanup runs and aborts its request.

### When Not to Use?

- When the request should continue even after the component unmounts.
- When the result must be cached or shared across components.
- When using a data-fetching library that already handles request cancellation and stale responses.

### Interview Answer

"I would use AbortController to cancel outdated API requests when the search value changes. This prevents older responses from overwriting the latest search results."

### Practice Task

- [ ] Create a search API.
- [ ] Simulate different API response times.
- [ ] Reproduce the race condition.
- [ ] Implement AbortController.
- [ ] Verify the latest response is displayed.

---

# 9. Infinite Re-rendering

### Interview Question

Your component is continuously re-rendering and sometimes goes into an infinite loop. What could be the reason?

### Scenario

You are using useEffect to update state, but the component keeps rendering repeatedly.

### Problem

Updating state triggers a re-render.

If the effect runs again and updates the same state, it can create an infinite loop.

### Incorrect Example

```jsx
useEffect(() => {
  setCount(count + 1);
});
```

### Simple Explanation

The effect runs after every render because there is no dependency array.

Every execution updates state and triggers another render.

### Recommended Solution

```jsx
useEffect(() => {
  setCount(1);
}, []);
```

The empty dependency array means the effect runs after the initial mount, subject to React Strict Mode development behavior.

### Why This Approach?

We control when the effect executes by defining its dependencies correctly.

### When Not to Use?

Don't blindly add an empty dependency array to every effect. Include the reactive values the effect actually depends on.

### Interview Answer

"An infinite loop can happen when useEffect updates state and its dependencies cause the effect to execute repeatedly. I would inspect the dependency array and make sure the effect only updates state when required."

### Practice Task

- [ ] Create an infinite loop intentionally.
- [ ] Understand why it happens.
- [ ] Fix the dependency issue.
- [ ] Practise using functional state updates.

---

# 10. Avoiding Prop Drilling

### Interview Question

Multiple components need the same user information. How will you avoid passing props through multiple intermediate components?

### Scenario

Imagine the following component hierarchy:

App → Dashboard → Sidebar → Profile

All components need access to the logged-in user information.

### Problem

Passing props through components that don't actually need the data is called prop drilling.

### Simple Explanation

Instead of passing user information through every component, we can use a shared state management solution.

### Recommended Solution

Depending on the application, we can use:

- Context API
- Redux Toolkit
- Zustand

Example using Context API:

```jsx
import { createContext, useContext } from 'react';

const UserContext = createContext(null);

function App() {
  const user = {
    name: 'Gopi',
    role: 'Developer',
  };

  return (
    <UserContext.Provider value={user}>
      <Dashboard />
    </UserContext.Provider>
  );
}

function Profile() {
  const user = useContext(UserContext);

  return <h2>{user.name}</h2>;
}
```

### Why This Approach?

Components can access shared user information without passing props through every intermediate component.

### When Not to Use?

- When data is needed by only one or two nearby components.
- When ordinary props are simpler.
- Avoid putting frequently changing unrelated data into one large context because context updates can cause many consumers to re-render.

### Interview Answer

"I would use Context API or a state management library like Redux Toolkit or Zustand to manage shared state and avoid unnecessary prop drilling."

### Practice Task

- [ ] Create a nested component hierarchy.
- [ ] Pass user information using props.
- [ ] Refactor using Context API.
- [ ] Try the same using Zustand or Redux Toolkit.

---

# 11. Independent API Calls Running Sequentially

### Interview Question

Your application has multiple independent API calls. Currently, they execute one after another. How will you improve performance?

### Scenario

A dashboard needs:

- User information
- Product information
- Order information

All three APIs are independent.

### Problem

Sequential API requests increase the total waiting time.

### Simple Explanation

Instead of waiting for one API to complete before calling another, we can execute all requests concurrently.

### Recommended Solution

Using Promise.all():

```javascript
const [users, products, orders] = await Promise.all([
  getUsers(),
  getProducts(),
  getOrders(),
]);
```

### Why This Approach?

All three requests start concurrently, and Promise.all waits until all resolve.

### When Not to Use?

- When the second API depends on the first API response.
- When you want successful results even if one API fails. In that situation, consider Promise.allSettled().

### Interview Answer

"I would use Promise.all to execute independent API requests concurrently instead of sequentially. This reduces the total waiting time."

### Practice Task

- [ ] Create three API functions.
- [ ] Call them sequentially.
- [ ] Measure execution time.
- [ ] Implement Promise.all.
- [ ] Compare execution times.
- [ ] Test Promise.allSettled.

---

# 12. Directly Modifying React State

### Interview Question

Your React application displays an outdated UI even after updating the state. What could be the reason?

### Scenario

You have an array of users. You add a new user directly into the existing array.

### Problem

You are modifying the existing state instead of creating a new reference.

### Incorrect Example

```jsx
users.push(newUser);

setUsers(users);
```

### Simple Explanation

React state should be treated as immutable.

Instead of modifying the existing array, create a new array and update the state.

### Recommended Solution

```jsx
setUsers((prevUsers) => [...prevUsers, newUser]);
```

### Why This Approach?

The new array has a different reference, allowing React to detect the state change.

### When Not to Use?

Don't mutate arrays or objects held in React state. For nested state, create new references at the levels being updated or use an immutable update tool such as Immer.

### Interview Answer

"I would update React state immutably. Instead of modifying the existing array or object, I would create a new reference using spread syntax or appropriate immutable update methods."

### Practice Task

- [ ] Create an array of users.
- [ ] Add a user using push().
- [ ] Observe the behavior.
- [ ] Update using spread syntax.
- [ ] Practise updating, deleting, and editing records.

---

# 13. Large Forms With 30 Input Fields

### Interview Question

Your application has a form with 30 input fields. Every time the user types, the entire form re-renders. How will you optimize it?

### Scenario

An employee registration form contains:

- Personal details
- Address details
- Employment details
- Bank details
- Documents

### Problem

Managing every input in a single parent state can cause unnecessary re-renders.

### Simple Explanation

We can split the form into smaller components and use an efficient form management library.

### Recommended Solution

Use React Hook Form.

```jsx
import { useForm } from 'react-hook-form';

function EmployeeForm() {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('name')} />

      <input {...register('email')} />

      <button type="submit">Submit</button>
    </form>
  );
}
```

### Why This Approach?

React Hook Form uses uncontrolled inputs by default and minimizes unnecessary re-renders through its subscription-based form state management.

### When Not to Use?

For small forms with two or three fields, normal controlled inputs using useState are often sufficient.

### Interview Answer

"For large forms, I would consider React Hook Form because it minimizes unnecessary re-renders and provides built-in validation and form state management."

### Practice Task

- [ ] Create a form with 30 fields.
- [ ] Implement it using useState.
- [ ] Implement it using React Hook Form.
- [ ] Compare rendering behavior.
- [ ] Add validation.

---

# 14. Slow Image Loading

### Interview Question

Your application takes a long time to load images. How will you optimize image performance?

### Scenario

An e-commerce application displays hundreds of product images.

### Problem

Large image files increase network usage and page loading time.

### Simple Explanation

We should reduce image size and load images only when needed.

### Recommended Solution

1. Image compression.
2. WebP or AVIF formats.
3. Lazy loading.
4. Responsive images.
5. CDN delivery.
6. Proper image dimensions.

Example:

```jsx
<img src="/images/product.webp" loading="lazy" alt="Product" />
```

### Why This Approach?

Lazy loading avoids downloading off-screen images immediately, while compression reduces the amount of data transferred.

### When Not to Use?

Avoid lazy loading images that are immediately visible above the fold or are important for initial page rendering. Those may need eager loading or preload hints.

### Interview Answer

"I would optimize images using modern formats like WebP, compression, lazy loading, and CDN delivery. This reduces network usage and improves page loading performance."

### Practice Task

- [ ] Create a product listing with 100 images.
- [ ] Test without lazy loading.
- [ ] Implement lazy loading.
- [ ] Compare Network tab results.
- [ ] Optimize image sizes.

---

# 15. Application Becomes Slow After 20–30 Minutes

### Interview Question

Your React application works fine initially, but after using it for 20–30 minutes, it becomes slow. What will you investigate?

### Scenario

An application works perfectly after login, but after continuous usage, the browser becomes slow.

### Problem

Possible reasons include:

- Memory leaks.
- Event listeners not removed.
- Timers not cleared.
- Subscriptions not cleaned up.
- Large objects retained in memory.
- Unnecessary background operations.

### Simple Explanation

A memory leak occurs when an application keeps references to objects or resources that are no longer needed.

### Recommended Solution

Clean up event listeners and timers.

Example:

```jsx
useEffect(() => {
  const handleResize = () => {
    console.log(window.innerWidth);
  };

  window.addEventListener('resize', handleResize);

  return () => {
    window.removeEventListener('resize', handleResize);
  };
}, []);
```

### Why This Approach?

The cleanup function removes the event listener when the component unmounts.

### When Not to Use?

Don't assume every performance issue is a memory leak. Check memory usage and browser performance before deciding.

### Interview Answer

"I would investigate memory usage using Chrome DevTools. I would check for memory leaks caused by uncleared timers, event listeners, subscriptions, and unnecessary retained references. I would implement proper cleanup functions."

### Practice Task

- [ ] Create an event listener.
- [ ] Mount and unmount the component.
- [ ] Observe the listener behavior.
- [ ] Implement cleanup.
- [ ] Inspect memory using Chrome DevTools.

---

# 16. CPU-Intensive JavaScript Operations

### Interview Question

Your React application performs a CPU-intensive calculation, and the UI freezes while the calculation is running. How will you solve this?

### Scenario

An application processes thousands of records or performs complex calculations in the browser.

While processing, the user cannot interact with the UI smoothly.

### Problem

JavaScript runs on the main thread by default. Long-running operations can block rendering and user interactions.

### Simple Explanation

We can move heavy calculations to a separate background thread using a Web Worker.

### Recommended Solution

Create a worker file.

`calculation.worker.js`

```javascript
self.onmessage = (event) => {
  const result = event.data.reduce((sum, value) => sum + value, 0);

  self.postMessage(result);
};
```

Use it in React:

```jsx
const worker = new Worker(new URL('./calculation.worker.js', import.meta.url), {
  type: 'module',
});

worker.postMessage(numbers);

worker.onmessage = (event) => {
  setResult(event.data);
};
```

In production code, also terminate the worker when it is no longer needed and handle errors.

### Why This Approach?

Web Workers execute JavaScript in a separate thread, keeping the main UI thread available for rendering and user interactions.

### When Not to Use?

- Simple calculations.
- Operations that execute very quickly.
- Tasks requiring direct DOM manipulation, which Web Workers cannot perform.

### Interview Answer

"I would use Web Workers for CPU-intensive operations. They execute JavaScript on a separate thread, preventing heavy calculations from blocking the main UI thread."

### Practice Task

- [ ] Create a large array.
- [ ] Perform a heavy calculation on the main thread.
- [ ] Observe UI responsiveness.
- [ ] Move the calculation to a Web Worker.
- [ ] Compare the behavior.

---

# Important Revision Notes

| Concept         | Purpose                                     |
| --------------- | ------------------------------------------- |
| React.memo      | Avoid unnecessary child renders             |
| useMemo         | Cache calculated values                     |
| useCallback     | Cache function references                   |
| Debouncing      | Delay execution until activity stops        |
| Throttling      | Limit execution frequency                   |
| Virtualization  | Render visible list items                   |
| Lazy Loading    | Load components when needed                 |
| Code Splitting  | Divide JavaScript bundles                   |
| Suspense        | Display fallback while lazy components load |
| AbortController | Cancel requests                             |
| Context API     | Share state across components               |
| Promise.all     | Execute independent promises concurrently   |
| React Hook Form | Efficient form handling                     |
| Web Workers     | Execute CPU-heavy tasks off the main thread |
| Cleanup         | Release unnecessary resources               |

---

# My Interview Preparation Checklist

## Week 1 – React Performance

- [ ] Understand React rendering lifecycle.
- [ ] Understand React.memo.
- [ ] Understand useMemo.
- [ ] Understand useCallback.
- [ ] Understand unnecessary re-renders.
- [ ] Practise React Profiler.
- [ ] Implement list virtualization.

## Week 2 – Real-time Scenarios

- [ ] Debouncing.
- [ ] Throttling.
- [ ] API race conditions.
- [ ] AbortController.
- [ ] Lazy loading.
- [ ] Code splitting.
- [ ] Promise.all and Promise.allSettled.

## Week 3 – Advanced Concepts

- [ ] Context API.
- [ ] Redux Toolkit.
- [ ] Large forms.
- [ ] Memory leaks.
- [ ] Web Workers.
- [ ] Image optimization.
- [ ] Browser performance debugging.

---

# Final Rule

**Don't just memorize the answer. Implement the solution yourself.**

For every question:

1. Understand the problem.
2. Explain why it happens.
3. Identify the best solution.
4. Write the code without looking.
5. Explain why you selected that approach.
6. Explain when you would not use it.

The goal is to become confident enough to explain and implement these solutions during a real React interview.
