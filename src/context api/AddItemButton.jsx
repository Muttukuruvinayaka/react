import React, { useContext } from 'react'
import { CartContext } from './CartContext'

const AddItemButton = ({item}) => {
    const {addItem}=useContext(CartContext)
  return (
    <div>
        <button onClick={()=>addItem(item)}>{item.name}</button>
    </div>
  )
}

export default AddItemButton
