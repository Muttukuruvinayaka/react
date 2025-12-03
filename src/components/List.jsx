import React from 'react'

const List = ({items}) => {
  return (
    <>
    <div>
        <ul>
            {items.map((fruit)=>(
              <li key={fruit}>{fruit}</li>
            ))}
        </ul>
    </div>
    </>
  )
}
export default List
