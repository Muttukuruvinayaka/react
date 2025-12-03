import React,{useState}from 'react'

const ExpensiveList = ({ items }) => {
  console.log("Child re-rendered!");

  const filtered = items.filter((item) => item % 2 === 0);

  return <div>Filtered count: {filtered.length}</div>;
};
const PerformanceMemo = () => {
  const [count, setCount] = useState(0);
  const items = Array.from({ length: 100000 }, (_, i) => i);
  return (
    <div>
       <button onClick={() => setCount((c) => c + 1)}>
        Re-render parent ({count})
      </button>
      <ExpensiveList items={items} />
    </div>
  )
}

export default PerformanceMemo
