import express from "express";
import path from "path";
import { ENV } from "./config/env.js";
import { connectDB } from "./config/db.js";
import { clerkMiddleware } from "@clerk/express";

const __dirname = path.resolve();

const app = express();
app.use(express.json())
app.use(clerkMiddleware()); // adds auth object under the req => req.auth
app.use("/api/inngest", serve({ client: inngest, functions }));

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
  console.log(`Server is up and running`);
  connectDB();
});

