// Q5. Debouncing – Avoiding Unnecessary API Calls
// Question:

// In your project, you have a search input. Whenever the user types a character, an API call is triggered. For example, searching for "React" triggers five API calls. How would you optimize this?

// Interview Answer:

// "I would implement debouncing. It delays the API call until the user stops typing for a specific duration, reducing unnecessary API requests."

import React, { useState, useEffect } from 'react';

const App = () => {
  const [val, setVal] = useState('');

  useEffect(() => {
    const id = setTimeout(() => {
      console.log(`api called ${val}`);
      // fetchData
    }, 500);

    return () => clearTimeout(id);
  }, [val]);

  return (
    <div>
      <input
        name="search"
        placeholder="search here"
        value={val}
        onChange={(e) => setVal(e.target.value)}
      />
    </div>
  );
};

export default App;

// What happens now?
// 1. User types R → timer starts.
// 2. User types e before 500ms → previous timer is cleared.
// 3. User types a → previous timer is cleared again.
// 4. User stops typing for 500ms → API call executes.
