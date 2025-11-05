import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

async function get(url) {
  const respons = await fetch(url);
  if (respons.status !== 200) throw new Error(respons.status);
  return await respons.json();
}

app.use(express.static(__dirname));

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

app.get("/", async (req, res) => {
  try {
    const data = await get(earthquakeUrl);
    res.render("index", {
      earthquakes: data.features,
      metadata: data.metadata,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
});

app.use((request, response, next) => {
  response.status(404).send("404");
});

app.listen(8080, () => {
  console.log("Serveren kører på http://localhost:8080");
});
