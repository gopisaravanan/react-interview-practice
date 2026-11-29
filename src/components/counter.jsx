import React,{useState} from 'react';


const Counter  =() => {

    const [count, setCount] = useState(0);

    const handleIncrease = () => {
        setCount((prev) => prev +1)
    }

        const handleDecrease = () => {
        setCount((prev) => prev - 1)
    }


    return(
        <div>
            <button onClick={handleIncrease}>Increase</button>
            <button onClick={handleDecrease}>Decrease</button>
            <h3>{count}</h3>
        </div>
    )
}

export default Counter;