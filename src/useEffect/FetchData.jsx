import React, { useEffect, useState } from 'react';

const FetchData = () => {
  const [users, setUser] = useState([]);   // state to store users
  const [loading, setLoading] = useState(true);  // loading state
  const [error, setError] = useState(null); // error state

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        console.log(data); 
        setUser(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Products</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            💰 {user.price} — {user.title}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FetchData;
