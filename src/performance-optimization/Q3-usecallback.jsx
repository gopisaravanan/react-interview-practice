// Q3. You are passing a function from a parent component to a child component. Every time the parent renders, the child also renders. How will you optimize it?

// Interview Answer:

// "I would use useCallback to maintain the same function reference between renders and React.memo to memoize the child component. This prevents unnecessary child re-renders when its props haven't changed."

import React, { useState, useCallback } from 'react';

const Child = React.memo(({ handleClick }) => {
  console.log('child component rendered');

  return <button onClick={handleClick}>"Click here"</button>;
});

const App = () => {
  const [count, setCount] = useState(0);

  // const handleClick = () => {
  //   console.log("button clicked")
  // }

  // add dependency array
  const handleClick = useCallback(() => {
    console.log('button clicked');
  }, []);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>count - {count}</button>
      <Child handleClick={handleClick} />
    </div>
  );
};

export default App;

// Explanation: useCallback maintains the same function reference, while React.memo prevents the child from re-rendering when its props haven't changed.
