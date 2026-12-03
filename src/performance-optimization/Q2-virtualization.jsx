// Q2. In your project, an admin dashboard displays 10,000 employee records in a table. When users open the page, the UI becomes slow because all records are rendered at once. How would you improve the performance?

// Interview Answer:
// "I would implement list virtualization using a library like React Window or TanStack Virtual. Instead of rendering all 10,000 records, it renders only the visible rows and a small buffer, reducing DOM elements and improving performance."

import { FixedSizeList } from 'react-window';

const users = Array.from({ length: 10000 }, (_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
}));

function UserList() {
  return (
    <FixedSizeList
      height={400}
      width={300}
      itemCount={users.length}
      itemSize={40}
    >
      {({ index, style }) => <div style={style}>{users[index].name}</div>}
    </FixedSizeList>
  );
}

export default UserList;

// Explanation: Even though we have 10,000 records, React Window renders only the rows visible in the 400px container (plus a small buffer), rather than rendering every row at once.
