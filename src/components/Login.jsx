import React, { useState } from 'react';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const hanleOnChange = (e) => {
    const { name, value } = e.target;
    console.log(name, value);
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email.trim()) {
      alert('Please enter your email');
      return;
    }
    if (!formData.password) {
      alert('Please enter your password');
      return;
    }
    alert('Loged in successfully');
  };

  return (
    <div>
      <h3>Login</h3>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input
          name="email"
          placeholder="Enter your email"
          type="email"
          value={formData.email}
          onChange={hanleOnChange}
        />
        <br />
        <br />
        <label htmlFor="password">Password</label>
        <input
          name="password"
          placeholder="Enter your password"
          label="Password"
          value={formData?.password}
          type="password"
          onChange={hanleOnChange}
        />
        <br />
        <br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
