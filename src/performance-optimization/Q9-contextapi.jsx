// "In your project, you have a dashboard with multiple nested components. The logged-in user's details are required in the Navbar, Sidebar, and Profile components. Currently, you are passing user data through multiple components using props, even though some components don't need that data. How would you solve this?"

// Interview answer:

// "I would use the Context API to avoid prop drilling. I can store the logged-in user's information in a Context Provider and access it directly from any child component using useContext()."

import React, { createContext, useContext } from 'react';

const UserContext = createContext();

const App = () => {
  const user = {
    name: 'Gopi',
    role: 'Developer',
  };

  return (
    <UserContext.Provider value={user}>
      <Dashboard />
    </UserContext.Provider>
  );
};

const Dashboard = () => {
  return <Profile />;
};

const Profile = () => {
  const user = useContext(UserContext);

  return <h2>Welcome, {user.name}</h2>;
};

export default App;

// Explanation:
// - createContext() creates a shared context.
// - Provider makes user data available to child components.
// - useContext() accesses that data directly without passing props through intermediate components.
// Remember: Use Context API for shared data such as logged-in user details, theme, and language settings.
