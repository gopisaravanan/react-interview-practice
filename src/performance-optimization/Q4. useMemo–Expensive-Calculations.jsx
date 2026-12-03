// Q4. useMemo – Expensive Calculations
// Question:

// In your project, a component displays a list of products and calculates the total price based on their quantities. Whenever the user updates an unrelated field, the component re-renders and performs the same calculation again. How would you optimize this?

// Interview Answer:

// "I would use useMemo to memoize the calculation result. It recalculates only when its dependencies change, avoiding unnecessary expensive calculations during re-renders."

import React, { useState, useMemo } from 'react';

const App = () => {
  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(10);

  const result = useMemo(() => {
    console.log('Calculating...');
    return number * 2;
  }, [number]);

  return (
    <div>
      <h3>Result - {result}</h3>
      <button onClick={() => setCount(count + 1)}>count - {count}</button>
      <button onClick={() => setNumber(number + 1)}>change number</button>
    </div>
  );
};

export default App;

// Explanation:
// - useMemo stores the calculated total.
// - Updating count won't recalculate the total.
// - It recalculates only when products changes.
// Remember: useMemo memoizes a calculated value, whereas useCallback memoizes a function.
