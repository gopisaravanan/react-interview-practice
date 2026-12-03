// Question:
// "In your project, you have a user management page that displays a list of employees. When you add a new employee using users.push(), sometimes the UI doesn't update as expected. What could be the reason, and how would you fix it?"

// Interview answer:

// "I would avoid directly modifying React state because React may not detect the change when the same array reference is passed back. Instead, I would create a new array using spread syntax and update the state immutably."

// Code example – Incorrect approach:
const addUser = (newUser) => {
  users.push(newUser);
  setUsers(users);
};

// Correct approach:
const addUser = (newUser) => {
  setUsers((prevUsers) => [...prevUsers, newUser]);
};

// Explanation:
// - ...prevUsers copies all existing users into a new array.
// - The new employee object is added at the end.
// - React receives a new array reference and updates the UI.
// Remember:
// - push() → Mutates the existing array.
// - [newUser] → Creates a new array but replaces existing data.
// - [...prevUsers, newUser] → Creates a new array and preserves existing data.
