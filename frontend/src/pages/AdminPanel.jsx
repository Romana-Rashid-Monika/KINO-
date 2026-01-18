import { useState } from "react";
import axios from "axios";

const AdminPanel = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleAddProduct = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post("http://localhost:5000/admin/add", 
        { name, price },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(res.data.message);
    } catch (err) {
      alert("Failed to add product");
    }
  };

  return (
    <div>
      <h2>Admin Panel</h2>
      <input placeholder="Product Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Price" onChange={(e) => setPrice(e.target.value)} />
      <button onClick={handleAddProduct}>Add Product</button>
    </div>
  );
};

export default AdminPanel;
