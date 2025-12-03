import React, { useState } from "react";

const NestedObjectUpdate = () => {
  const [user, setUser] = useState({
    name: "vinay",
    address: {
      city: "Hyderabad",
      zip: "500001",
    },
  });

  // update name
  const updateName = (e) => {
    setUser({
      ...user,           
      name: e.target.value, 
    });
  };

  // update city
  const updateCity = (e) => {
    setUser({
      ...user,                 
      address: {
        ...user.address,       
        city: e.target.value,  
      },
    });
  };

  // update zip
  const updateZip = (e) => {
    setUser({
      ...user,
      address: {
        ...user.address,
        zip: e.target.value,
      },
    });
  };

  return (
    <div>
      <h2>User Info</h2>
      <p>
        <b>Name:</b> {user.name}
      </p>
      <p>
        <b>City:</b> {user.address.city}
      </p>
      <p>
        <b>Zip:</b> {user.address.zip}
      </p>

      <input
        type="text"
        value={user.name}
        onChange={updateName}
        placeholder="Update name"
      />
      <input
        type="text"
        value={user.address.city}
        onChange={updateCity}
        placeholder="Update city"
      />
      <input
        type="text"
        value={user.address.zip}
        onChange={updateZip}
        placeholder="Update zip"
      />
    </div>
  );
};

export default NestedObjectUpdate;
