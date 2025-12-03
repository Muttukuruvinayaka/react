import React, { useReducer } from "react";

const ShoppingCartItem = () => {
  // Reducer function
  const cartReducer = (state, action) => {
    switch (action.type) {
      case "ADD_ITEM":
        return {
          ...state,
          items: [...state.items, action.payload],
          total: state.total + action.payload.price,
        };

      case "REMOVE_ITEM": {
        // ⚡ Wrap logic in curly braces to allow const declarations
        const removedItem = state.items.find((item) => item.id === action.payload);
        if (!removedItem) return state; // safety check

        const updatedItems = state.items.filter((item) => item.id !== action.payload);

        return {
          ...state,
          items: updatedItems,
          total: state.total - removedItem.price,
        };
      }

      case "CLEAR_CART":
        return {
          items: [],
          total: 0,
        };

      default:
        return state;
    }
  };

  const [cart, dispatch] = useReducer(cartReducer, {
    items: [],
    total: 0,
  });

  const products = [
    { id: 1, name: "Apple", price: 30 },
    { id: 2, name: "Banana", price: 10 },
    { id: 3, name: "Orange", price: 20 },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Shopping Cart</h2>

      <h3>Products</h3>
      {products.map((product) => (
        <div key={product.id}>
          {product.name} - ₹{product.price}{" "}
             <button onClick={() => dispatch({ type: "ADD_ITEM", payload: product })} style={{margin:"10px"}}>
            Add to Cart
          </button>
        </div>
      ))}

      <h3>Your Cart</h3>
      {cart.items.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <ul>
          {cart.items.map((item) => (
            <li key={item.id}>
              {item.name} - ₹{item.price}{" "}
              <button onClick={() => dispatch({ type: "REMOVE_ITEM", payload: item.id })}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <h3>Total: ₹{cart.total}</h3>
      <button onClick={() => dispatch({ type: "CLEAR_CART" })}>Clear Cart</button>
    </div>
  );
};

export default ShoppingCartItem;
