// Q12. Large Forms – React Hook Form
// Scenario-based question:

// "In your project, you have an employee registration form with 30 input fields. Whenever a user types into one field, the entire form re-renders, making the application slow. How would you optimize it?"

// Interview answer:

// "I would use React Hook Form to manage large forms efficiently. It uses uncontrolled inputs by default and minimizes unnecessary re-renders. It also provides built-in form validation and submission handling."

import { useForm } from 'react-hook-form';

const EmployeeForm = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('name')} placeholder="Name" />

      <input {...register('email')} placeholder="Email" />

      <button type="submit">Submit</button>
    </form>
  );
};

export default EmployeeForm;

// Remember: For large forms, React Hook Form is useful. For small forms, normal useState is often sufficient with multiple smaller componets
