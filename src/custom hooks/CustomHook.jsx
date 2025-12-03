import React, { useEffect, useState } from 'react'

 const useFetch=(url)=>{
        const[data,setData]=useState(null)
        const[loading,setLoading]=useState(true)

        useEffect(()=>{
          fetch(url)
          .then(res=>res.json())
          .then(result=>{
            setData(result)
            setLoading(false)
          })
        },[url])
        return{data,loading}
    }
const CustomHook = () => {
   
    const{data,loading}=useFetch("https://jsonplaceholder.typicode.com/users")
    if (loading) return <p>Loading...</p>;
  return (
    <>
   <div>
      <ul>
      {data.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
    </div>
    </>
  )
}

export default CustomHook
