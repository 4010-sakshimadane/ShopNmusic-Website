import React, { useEffect, useState } from "react";
import client from "./api";

function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    client.get("/restaurants/")
      .then(res => setRestaurants(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Restaurants</h2>
      <div className="row">
        {restaurants.map(r => (
          <div key={r.id} className="col-md-4 mb-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">{r.name}</h5>
                <p className="card-text">Cuisine: {r.category}</p>
                <p className="card-text">Location: {r.address}</p>
                <p className="card-text">Rating: {r.avg_rating}/5</p>
                <button className="btn btn-success">View Menu</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Restaurants;
