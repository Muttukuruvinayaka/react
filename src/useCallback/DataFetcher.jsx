import React,{useState,useCallback} from 'react'

const DataFetcher = () => {
     const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  
  // ✅ Memoized fetch function
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
      const json = await res.json();
      setData(json);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  }, []);
  return (
    <>
      <div>
      <h2>Fetch Data Example</h2>
      <button onClick={fetchData}>Fetch Post</button>

      {loading && <p>Loading...</p>}
      {data && (
        <div>
          <h3>{data.title}</h3>
          <p>{data.body}</p>
        </div>
      )}
    </div>
    </>
  )
}

export default DataFetcher
