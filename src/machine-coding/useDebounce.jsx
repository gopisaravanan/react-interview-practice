import React, { useState, useEffect } from 'react';

const useDebounce = (val, delay) => {
  const [debouncedValue, setDebouncedValue] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(val);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [val, delay]);

  return debouncedValue;
};

const App = () => {
  const [val, setVal] = useState('');
  const debouncedValue = useDebounce(val, 500);

  useEffect(() => {
    console.log(val);
  }, [debouncedValue]);

  const handleOnChange = (e) => {
    setVal(e.target.value);
  };

  return (
    <div>
      <h3>Search</h3>
      <input value={val} placeholder="search here" onChange={handleOnChange} />
    </div>
  );
};

export default App;
