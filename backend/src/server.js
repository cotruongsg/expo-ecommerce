import express from "express";
import path from "path";
import { ENV } from "./config/env.js";


const __dirname = path.resolve();

const app = express();

app.get("/api/health", (req, res) => {
    res.status(200).json({message: "Server is healthy"});
})

// Make our production is ready or not
if(ENV.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../admin/dist")));

  app.get("{*any}", (req, res) => {
    res.sendFile(path.join(__dirname, "../admin/dist/index.html"));
  });
}

app.listen(ENV.PORT, () => {
  console.log(`Server is running on port ${ENV.PORT}`);
});

