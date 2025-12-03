import React,{useState,useMemo} from 'react'

const Concatenation = () => {
    const usersData = Array.from({ length: 5000 }, (_, i) => ({
  id: i,
  name: `User_${i}`,
}));
const [toggle, setToggle] = useState(false);

  // Expensive string concatenation
  const bigString = useMemo(() => {
    console.log("Concatenating strings...");
    return usersData.map((u) => u.name).join(", "); // one huge string
  }, []);
  return (
    <>
     <div>
      
      <button onClick={() => setToggle(!toggle)}>
        Toggle state (re-render)
      </button>
      <p>{toggle}</p>

      <p>
        <strong>First 100 chars of big string:</strong>
      </p>
      <p>{bigString.substring(0, 1)}</p>
    </div>
    </>
  )
}

export default Concatenation
