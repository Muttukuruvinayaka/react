import React ,{useMemo,useState}from 'react'

const ExpensiveList = ({ items }) => {
  console.log("Child re-rendered!");

  // ✅ Filter is memoized
  const filtered = useMemo(() => {
    console.log("Running expensive filter...");
    return items.filter((item) => item % 2 === 0);
  }, [items]);

  return <div>Filtered count: {filtered.length}</div>;
};
const PerformanceWithMemo = () => {
  const [count, setCount] = useState(0);
  const items = useMemo(() => Array.from({ length: 100000 }, (_, i) => i), []);
  // Array.from // creates new array
  return (
    <div>
      <button onClick={() => setCount((c) => c + 1)}>
        Re-render parent ({count})
      </button>
      <ExpensiveList items={items} />
    </div>
  );
}

export default PerformanceWithMemo
