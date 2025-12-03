import { useState, useEffect } from "react";

const Products = () => {
  const [value, setValue] = useState("products");
  const [count, setCount] = useState(0);
  console.log(count);
  const onIncrement = () => {
    setCount((prev) => prev + 1);
  };

  useEffect(() => {
    document.title = `${count}`;
    setValue("This is products page");
  }, [count]);
  return (
    <div>
      <h2>{value}</h2>
      <h2>{count}</h2>
      <button onClick={onIncrement}>Increment</button>
    </div>
  );
};

export default Products;
