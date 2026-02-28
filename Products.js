import React, { useEffect, useState } from "react";
import client from "./api";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    client.get("/products/")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Products</h2>
      <div className="row">
        {products.map(p => (
          <div key={p.id} className="col-md-4 mb-4">
            <div className="card h-100">
              {p.image && <img src={p.image} className="card-img-top" alt={p.name} />}
              <div className="card-body">
                <h5 className="card-title">{p.name}</h5>
                <p className="card-text">Category: {p.category}</p>
                <p className="card-text">₹ {p.price}</p>
                <p className="card-text">Stock: {p.stock}</p>
                <button className="btn btn-primary">Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
