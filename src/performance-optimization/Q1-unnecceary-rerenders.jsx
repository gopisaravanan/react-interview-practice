// Q1. In your project, you have a dashboard with multiple child components. Whenever the parent component's state changes, all the child components are re-rendering, even though their props haven't changed. This is affecting UI performance. How would you solve this?

// Interview Answer:
// "I would use React.memo to memoize child components. It performs a shallow comparison of props and prevents unnecessary re-renders when the props haven't changed."

import React, { useState } from 'react';

const Child = React.memo(({ title }) => {
  console.log('child component rendered');

  return <div>{title}</div>;
});

const App = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>count - {count}</button>
      <Child title="dashboard" />
    </div>
  );
};

export default App;

// Explanation: When count changes, the parent re-renders. But the Child component doesn't re-render because its title prop hasn't changed.
