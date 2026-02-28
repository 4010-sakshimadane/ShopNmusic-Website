import React, { useEffect, useState } from "react";
import client from "./api";

function Returns() {
  const [returns, setReturns] = useState([]);
  const [form, setForm] = useState({ order: "", order_item: "", reason: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    client.get("/orders/returns/")
      .then(res => setReturns(res.data))
      .catch(() => {});
  }, []);

  const submitReturn = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      await client.post("/orders/returns/", {
        order: form.order ? Number(form.order) : null,
        order_item: form.order_item ? Number(form.order_item) : null,
        reason: form.reason
      });
      setMessage("Return requested successfully");
      const res = await client.get("/orders/returns/");
      setReturns(res.data);
      setForm({ order: "", order_item: "", reason: "" });
    } catch {
      setMessage("Failed to request return. Check order and item ids.");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Returns & Refunds</h2>
      <div className="row">
        <div className="col-md-5">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Request a return</h5>
              {message && <div className="alert alert-info">{message}</div>}
              <form onSubmit={submitReturn}>
                <div className="mb-3">
                  <label className="form-label">Order ID</label>
                  <input className="form-control" value={form.order} onChange={(e)=>setForm({...form, order:e.target.value})} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Order Item ID (optional)</label>
                  <input className="form-control" value={form.order_item} onChange={(e)=>setForm({...form, order_item:e.target.value})} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Reason</label>
                  <textarea className="form-control" value={form.reason} onChange={(e)=>setForm({...form, reason:e.target.value})} required />
                </div>
                <button className="btn btn-warning w-100">Submit Return</button>
              </form>
            </div>
          </div>
        </div>
        <div className="col-md-7">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Your return requests</h5>
              {returns.length === 0 ? (
                <p className="text-muted">No return requests yet.</p>
              ) : (
                <ul className="list-group">
                  {returns.map(r => (
                    <li key={r.id} className="list-group-item d-flex justify-content-between align-items-center">
                      <span>
                        #{r.id} • Order {r.order} • {r.reason}
                      </span>
                      <span className="badge bg-secondary">{r.status}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Returns;
