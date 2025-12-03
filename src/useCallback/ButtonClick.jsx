import React,{useCallback} from 'react'

const ButtonClick = () => {
     const items = ["Apple", "Banana", "Cherry"];

     // ✅ Single memoized function
     const handleClick = useCallback((item) => {
     console.log("Clicked:", item);
     }, []);
  return (
    <div>
       {items.map((item) => (
        <button key={item} onClick={() => handleClick(item)}>
          {item}
        </button>
      ))}
    </div>
  )
}

export default ButtonClick
