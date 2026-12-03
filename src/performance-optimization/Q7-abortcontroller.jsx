// Question:

// "In your project, you have a search input that triggers API calls. When users type quickly, multiple API requests are triggered. Sometimes, the previous API response overwrites the latest response. How would you prevent this?"

// Interview answer:

// "I would use AbortController to cancel the previous API request when a new search request starts. This ensures that an outdated response doesn't overwrite the latest search results."

import React, { useState, useEffect } from 'react';

const App = () => {
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!search) return;

    const controller = new AbortController();

    const fetchData = async () => {
      try {
        const response = await fetch(`/api/users?search=${search}`, {
          signal: controller.signal,
        });

        const data = await response.json();
        console.log(data);
      } catch (error) {
        if (error.name === 'AbortError') {
          console.log('Previous request cancelled');
        } else {
          console.error(error);
        }
      }
    };

    fetchData();

    return () => controller.abort();
  }, [search]);

  return (
    <input
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search users..."
    />
  );
};

export default App;
