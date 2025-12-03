import React from 'react'

const ListItem = ({item}) => {
  console.log("Rendered:", item.id);
  return (
 <>
    <li>{item.text}</li>
 </>
);
}

export default ListItem
