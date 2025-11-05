import express, { request, response } from "express";
const router = express.Router();

const usersArray = [
  { name: "Alice", age: 30 },
  { name: "Bob", age: 25 },
  { name: "Charlie", age: 35 },
];

// GET /users - Return the users array as JSON
router.get("/", (req, res) => {
  res.json(usersArray);
});

// POST /users/create - Add a new user
router.post("/create", (req, res) => {
  // Get name and age from the form data
  const { name, age } = req.body;

  const newUser = {
    name: name,
    age: parseInt(age), // Convert string to number
  };
  usersArray.push(newUser);

  // Redirect back to home page to see updated list
  res.redirect("/");
});

export default router;
