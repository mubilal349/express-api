const express = require("express");
const app = express();
const data = require("./data.json");

app.use(express.json());

const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Hello");
});

// Api with id
app.get("/api/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const user = data.users.find((u) => u.id === userId);
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ message: "Not found" });
  }
});
app.get("/api/products/name", (req, res) => {
  let html = `<h1>Product List:</h1>`;

  data.products.forEach((product) => {
    html += `<li>${product.name}</li>`;
  });
  html += `<ul></ul>`;
  res.send(html);
});
app.get("/api/orders", (req, res) => {
  let orderHtml = `<h2>Order Status:</h2>`;

  data.orders.forEach((orderStatus) => {
    orderHtml += `<P>${orderStatus.status}</p>`;
  });
  //   orderHtml += `<h5></h5>`;
  res.send(orderHtml);
});

app.listen(PORT, () => {
  console.log(`The server are listen : ${PORT} number`);
});
