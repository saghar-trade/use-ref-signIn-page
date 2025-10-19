import React, { useState, useEffect, useRef } from 'react'

export default function CounterLatest() {

    const [count, setCount] = useState(0)
    const countRef = useRef(count)
    // const latestCount = {
    //     current: count
    // }
    useEffect(() => {
        countRef.current = count
        setTimeout(() => {
            console.log(`countRef: ${countRef.current}`);
            //console.log(`latestCount: ${latestCount.current}`);
        }, 2000);
    })

    return (
        <div>
            <p style={{ color: '#fff' }}>click count is {count}</p>
            <button onClick={() => setCount(count + 1)}>Click!</button>
        </div>
    )
}
