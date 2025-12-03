import React, { useContext } from 'react'
import { CartContext } from './CartContext'


const CartDisplay = () => {
    const {cartItems,removeItem}=useContext(CartContext)

    if (cartItems.length === 0) return <p>Cart is empty.</p>;
  return (
    <div>
        <h2>Shopping Cart</h2>
            <ul>
                {cartItems.map((item)=>(
                    <li key={item.id}>
                        {item.name}-${item.price}
                        <button onClick={()=>removeItem(item.id)}>remove</button>
                    </li>
                ))}
            </ul>
    </div>
  )
}

export default CartDisplay
