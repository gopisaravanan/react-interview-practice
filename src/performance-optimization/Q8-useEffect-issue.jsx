// Scenario-based question:

// "In your project, you have a component that displays a counter. You are using useEffect to update the counter, but the component keeps re-rendering continuously and the browser becomes slow. What could be the reason, and how would you fix it?"

// Interview answer:

// "An infinite loop can happen when useEffect updates a state variable and runs again after every render. I would check the dependency array and make sure the effect runs only when required."

import React, { useState, useEffect } from 'react';

const App = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(count + 1);
    // should add dependency array to avoid infinite rerender
  }, []);

  return <h2>Count: {count}</h2>;
};

export default App;
