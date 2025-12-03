import React,{useState,useMemo} from 'react'


function Child({ config }) {
  console.log("Child rendered");
  return <div>Theme: {config.theme}</div>;
}

const ParentMemo = () => {
    const [count, setCount] = useState(0);

  // Memoize the object so reference stays stable
  const config = useMemo(() => ({ theme: "dark" }), []);
  return (
    <div>
       <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <Child config={config} />
      
    </div>
  )
}

export default ParentMemo
