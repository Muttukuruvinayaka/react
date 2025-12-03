import React,{useState,useMemo} from 'react'

const ShoppingCartMemo = () => {
    // Sample cart items (id, name, price, quantity)
  const [cart, setCart] = useState([
    { id: 1, name: "Laptop", price: 800, quantity: 1 },
    { id: 2, name: "Headphones", price: 100, quantity: 2 },
    { id: 3, name: "Mouse", price: 50, quantity: 1 }
  ]);

  const taxRate = 0.1; // 10% tax

  // ✅ Memoized subtotal
  const subtotal = useMemo(() => {
    console.log("Calculating subtotal...");
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cart]);

  // ✅ Memoized tax (depends on subtotal)
  const tax = useMemo(() => {
    console.log("Calculating tax...");
    return subtotal * taxRate;
  }, [subtotal]);

  // ✅ Memoized total (depends on subtotal + tax)
  const total = useMemo(() => {
    console.log("Calculating total...");
    return subtotal + tax;
  }, [subtotal, tax]);

  // Increment quantity (causes recompute)
  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item //If the item’s ID matches, return a new object with quantity increased by 1. Otherwise, return the item as-is.
        
      )
    );
  };
  return (
        <>
        <div style={{ padding: 20 }}>
      <h2>Shopping Cart</h2>
      <ul>
        {cart.map((item) => (
          <li key={item.id}>
            {item.name} (rs{item.price}) × {item.quantity}
            <button onClick={() => increaseQty(item.id)}>+</button>
          </li>
        ))}
      </ul>

      <h3>Subtotal: rs{subtotal.toFixed(2)}</h3>
      <h3>Tax: rs{tax.toFixed(2)}</h3>
      <h2>Total: rs{total.toFixed(2)}</h2>
    </div>
   </>
  )
}

export default ShoppingCartMemo
