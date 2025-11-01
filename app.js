const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();

app.use(express.urlencoded({ extended: true })); // Important!
app.use(express.json());

const DATA_FILE = path.join(__dirname, "data.json");

// Helper: Read JSON
const readData = () => {
  if (!fs.existsSync(DATA_FILE)) {
    // Create file if it doesn't exist
    fs.writeFileSync(DATA_FILE, JSON.stringify({ users: [] }, null, 2));
  }
  const jsonData = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(jsonData);
};

// Helper: Write JSON
const writeData = (data) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};
app.get("/", (req, res) => {
  res.send(`
    <h2>Add User</h2>
    <form action="/add-user" method="POST">
      <input type="text" name="name" placeholder="Name" required /><br/><br/>
      <input type="email" name="email" placeholder="Email" required /><br/><br/>
      <button type="submit">Add User</button>
    </form>
  `);
});

// GET all users
app.get("/api/users", (req, res) => {
  const data = readData();
  res.json(data.users);
});

// POST new user

// Handle form POST
app.post("/add-user", (req, res) => {
  console.log(req.body); // For debugging

  const { name, email } = req.body;
  if (!name || !email) {
    return res.send("Name and email are required!");
  }

  const dataPath = path.join(__dirname, "data.json");

  // Read existing data.json
  let data = { users: [] };
  if (fs.existsSync(dataPath)) {
    data = JSON.parse(fs.readFileSync(dataPath));
  }

  // Add new user
  data.users.push({
    id: data.users.length + 1,
    name,
    email,
  });

  // Save back to file
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

  res.send(`<p>User added successfully!</p><a href="/">Add another user</a>`);
});

// PUT (update) user
app.put("/api/users/:id", (req, res) => {
  const data = readData();
  const index = data.users.findIndex((u) => u.id === parseInt(req.params.id));
  if (index !== -1) {
    data.users[index] = { ...data.users[index], ...req.body };
    writeData(data);
    res.json(data.users[index]);
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

// DELETE user
app.delete("/api/users/:id", (req, res) => {
  const data = readData();
  const index = data.users.findIndex((u) => u.id === parseInt(req.params.id));
  if (index !== -1) {
    const deleted = data.users.splice(index, 1);
    writeData(data);
    res.json(deleted[0]);
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
