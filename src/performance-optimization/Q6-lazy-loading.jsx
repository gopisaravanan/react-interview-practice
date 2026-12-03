// Q6. Lazy Loading – Improving Initial Page Load
// Scenario-based question:

// "In your project, you have a dashboard with five modules. When users open the dashboard, the entire application takes a long time to load because all five modules are loaded immediately. How would you optimize the initial loading time?"

// Interview answer:

// "I would use code splitting with React.lazy() and Suspense. Code splitting divides the application bundle into smaller chunks, and lazy loading ensures those chunks are loaded only when required. This reduces the initial bundle size and improves page loading performance."

import React, { useState, lazy, Suspense } from 'react';

const Reports = lazy(() => import('./Reports'));

const App = () => {
  const [showReports, setShowReports] = useState(false);

  return (
    <div>
      <button onClick={() => setShowReports(true)}>View Reports</button>

      {showReports && (
        <Suspense fallback={<p>Loading reports...</p>}>
          <Reports />
        </Suspense>
      )}
    </div>
  );
};

export default App;

// Explanation:
// - React.lazy() loads the Reports component only when needed.
// - Suspense displays a fallback while the component loads.
// - This reduces the initial JavaScript bundle size.
// Remember: Lazy loading means loading components only when they are required. React.lazy() with dynamic import() enables code splitting in React.
