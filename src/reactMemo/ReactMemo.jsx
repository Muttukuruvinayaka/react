import React,{useMemo, useState}from 'react'

const Child = React.memo(({ user }) => {
  console.log("Child rendered");
  return <h3>{user.name}</h3>;
});


const ReactMemo = () => {
   const [count, setCount] =useState(0);
   const user = useMemo(()=>({ name: "Naveen" }),[]);

  return (
    <div>
       <h1>{count}</h1>
      <button onClick={() => setCount(c => c + 1)}>Increase</button>
      <Child user={user} />
    </div>
  );
}

export default ReactMemo
