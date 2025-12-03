import React, { useCallback, useState ,useMemo
 } from 'react'
import { CartContext } from './CartContext'

const CartProvider = ({children}) => {
    const [cartItems,setcartItems]=useState([])
    
    const addItem=useCallback((item)=>{
        setcartItems((prevItems)=>[...prevItems,item])
    },[])

    const removeItem=useCallback((id)=>{
        setcartItems((prevItems)=>prevItems.filter((item)=>item.id!==id))
    },[])

      // ✅ useMemo prevents re-creating the value object on every render
  const value = useMemo(() => {
    return { cartItems, addItem, removeItem };
  }, [cartItems, addItem, removeItem]);

  return (

      <CartContext.Provider value={value}>
          {children}
      </CartContext.Provider>
   
  )
}

export default CartProvider
