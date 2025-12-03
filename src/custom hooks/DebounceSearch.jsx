import React,{useEffect, useState} from 'react'

const useDebounce=(value,delay=500)=>{
    const[debounced,setBounce]=useState(value)
    useEffect(()=>{
        const handler=setTimeout(()=>{
            setBounce(value)
        },delay)
         // Cleanup if value changes before delay time
    return () => {
      clearTimeout(handler); //  Cancel previous timer
    };
  }, [value, delay]);

    return debounced
}

const DebounceSearch = () => {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 600);

    useEffect(() => {
    if (debouncedQuery) {
      console.log("🔍 Searching for:", debouncedQuery);
      // Example: fetch(`https://api.example.com/search?q=${debouncedQuery}`)
    }
  }, [debouncedQuery]);
  return (
    <div>
       <h2>Debounced Search</h2>
      <input
        type="text"
        placeholder="Type to search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <p>Typing: {query}</p>
      <p>Debounced: {debouncedQuery}</p>
    </div>
  )
}

export default DebounceSearch
