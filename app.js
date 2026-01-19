program6/
├─ myinventory.js          ← Node / Express backend
├─ package.json            
│
└─ program6-frontend/      ← React app (created using CRA)
   ├─ node_modules/
   ├─ public/
   │   └─ index.html
   └─ src/
       ├─ to_inventory.js  ← React components (axios calls)
       ├─ index.js         ← Renders components
       ├─ App.js           ← (can be unused / default)
       └─ index.css

step 1 
touch myinventory.js

npm init -y
npm install express cors

npx create-react-app program6_frontend

Backend – myinventory.js
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let inventory = [
  { id: 1, prodname: "prod1", qty: 12, price: 12 },
  { id: 2, prodname: "prod2", qty: 1, price: 13 }
];

app.get("/", (req, res) => res.json(inventory));

app.post("/add", (req, res) => {
  inventory.push(req.body);
  res.json(inventory);
});

app.listen(8000, () => console.log("Server running on 8000"));


Frontend – src/to_inventory.js
import React, { useState } from "react";
import axios from "axios";

function Display_Inventory() {
  const [list, setList] = useState([]);

  axios.get("http://localhost:8000")
    .then(r => setList(r.data));

  return (
    <table border="1">
      <tr><th>ID</th><th>Name</th><th>Qty</th><th>Price</th></tr>
      {list.map(i =>
        <tr key={i.id}>
          <td>{i.id}</td><td>{i.prodname}</td>
          <td>{i.qty}</td><td>{i.price}</td>
        </tr>
      )}
    </table>
  );
}

function AddInventory() {
  const [i, setI] = useState({});

  const add = async () => {
    await axios.post("http://localhost:8000/add", i);
  };

  return (
    <>
      <input placeholder="ID" onChange={e => setI({ ...i, id: e.target.value })} />
      <input placeholder="Name" onChange={e => setI({ ...i, prodname: e.target.value })} />
      <input placeholder="Qty" onChange={e => setI({ ...i, qty: e.target.value })} />
      <input placeholder="Price" onChange={e => setI({ ...i, price: e.target.value })} />
      <button onClick={add}>Add</button>
    </>
  );
}

export { Display_Inventory, AddInventory };


src/index.js
import React from "react";
import ReactDOM from "react-dom/client";
import { Display_Inventory, AddInventory } from "./to_inventory";

ReactDOM.createRoot(document.getElementById("root")).render(
  <>
    <Display_Inventory />
    <AddInventory />
  </>
);


to run in 1 terminal write 
node myinventory.js

2nd terminal
cd program6_frontend
npm start


Node → http://localhost:8000

React → http://localhost:3000
