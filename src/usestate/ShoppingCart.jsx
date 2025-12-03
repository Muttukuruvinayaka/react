import React, { useState } from "react";

 function ShoppingCart() {
  const [cart, setCart] = useState([]); 
  const [item, setItem] = useState(""); 

  // Add item to cart
  const handleAdd = (e) => {
    e.preventDefault();
    if (!item.trim()) return;
    setCart((prev) => [...prev, item]); 
    setItem(""); 
  };

  // Remove item by index
  const handleRemove = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h2>🛍️ Shopping Cart</h2>

      <form onSubmit={handleAdd}>
        <input
          type="text"
          value={item}
          onChange={(e) => setItem(e.target.value)}
          placeholder="Enter item"
         
        />
        <button type="submit" >
          Add
        </button>
      </form>
      <ul >
        {cart.length === 0 && <p>No items in cart</p>}
        {cart.map((product, index) => (
          <li key={index}>
            {product}{" "}
            <button onClick={() => handleRemove(index)} >
              ❌ Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ShoppingCart
