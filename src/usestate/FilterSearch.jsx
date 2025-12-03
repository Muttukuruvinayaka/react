import React, { useState } from 'react'

const FilterSearch = () => {
    const names=["Vinay","Krishna","Ram","Vishnu"]
    const[search,setSearch]=useState("")
    const filteredNames=names.filter((name)=>name.toLowerCase().includes(search.toLowerCase()))
  return (
    <>
     <div>
        <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)} />

        <ul>
            {filteredNames.length>0?(filteredNames.map((name,index)=><li key={index}>{name}</li>)):(<p>no matches found</p>)}
        </ul>
     </div>
    </>
  )
}

export default FilterSearch
