import express from "express";
import deployRouter from "./src/routes/deploy-route.js";
import serveRouter from "./src/routes/serve-route.js";

const app = express();
app.use(express.json());

app.use("/api/deploy", deployRouter);

app.use("/sites", serveRouter);

app.listen("5000", () => {
    console.log("App is listening on port 5000");
});