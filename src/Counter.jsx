import React, { useState, useEffect, useRef } from 'react'

export default function Counter() {

    const [count, setCount] = useState(0)
    const countRef = useRef(count)

    useEffect(() => {
        const diff = count - countRef.current;
        console.log(`diff ${diff}`);
        countRef.current = count
    })

    return (
        <div>
            <p style={{ color: '#fff' }}>click count is {count}</p>
            <button onClick={() => setCount(count + 1)}>Add 1</button>
            <button onClick={() => setCount(count + 2)}>Add 2</button>
            <button onClick={() => setCount(count + 3)}>Add 3</button>
        </div>
    )
}
