// Scenario-based question:

// "In your project, the React application works fine initially, but after using it for 20–30 minutes, it becomes slow. What would you investigate, and how would you fix it?"

// Interview answer:

// "I would investigate memory leaks using Chrome DevTools. I would check for uncleared timers, event listeners, and subscriptions. I would implement proper cleanup functions in useEffect to prevent unnecessary resource usage."

import { useEffect } from 'react';

const WindowResize = () => {
  useEffect(() => {
    const handleResize = () => {
      console.log(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <h2>Resize the browser</h2>;
};

export default WindowResize;

// Explanation:
// - addEventListener() registers an event listener.
// - The useEffect cleanup function runs when the component unmounts.
// - removeEventListener() removes the listener and prevents it from remaining active unnecessarily.
// Remember: Always clean up event listeners, timers, and subscriptions when they are no longer needed.
