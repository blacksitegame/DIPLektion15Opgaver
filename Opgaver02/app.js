import express from "express";
import path, { format } from "path";
import { fileURLToPath } from "url";
import users from "./users.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

async function get(url) {
  const respons = await fetch(url);
  if (respons.status !== 200) throw new Error(respons.status);
  return await respons.json();
}

app.use(express.static(__dirname));
app.use("/users", users);

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

app.get("/", async (req, res) => {
  try {
    // Fetch users from the /users route to display them
    const usersData = await get("http://localhost:3000/users");
    res.render("index", { usersArray: usersData });
  } catch (error) {
    res.status(500).send("Der skete en fejl på serveren");
  }
});

app.listen(3000, () => {
  console.log("Serveren kører på http://localhost:3000");
});
