const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const useragent = require("express-useragent");
require("dotenv").config({ path: "./config/.env" });
const apiV1Router = require("./routers/api_v1.router");
const adminApiV1Router = require("./routers/admin_api_v1.router");
const checkMaintenanceMode = require("./middlewares/check_maintenance_mode");
const healtCtrl = require("./controllers/health.controller");

const app = express();

// PROXY CONFIG
app.set("trust proxy", 1);

// CORS CONFIG
const corsOptions = {
  origin: [process.env.ORIGIN_1, process.env.ORIGIN_2].filter(Boolean),
  credentials: true,
};

app.use(cors(corsOptions));

if (process.env.NODE_ENV === "development") {
  const morgan = require("morgan");
  app.use(morgan("dev"));
}

//MIDDLEWARES;
app.use("*", checkMaintenanceMode);
app.use(cookieParser());
app.use(express.json());
app.use(useragent.express());

//HEALTH
app.get("/health", healtCtrl);

// ROUTES
app.use("/api/v1", apiV1Router);
app.use("/api/admin/v1", adminApiV1Router); // COMPLETE UPDATE IS NEEDED FOR ADMIN ROUTES

mongoose
  .connect(process.env.DB_ACCESS)
  .then(async () => {
    console.log("Connected to DB");
    app.listen(process.env.PORT, "0.0.0.0", async () => {
      console.log("Server started on port " + process.env.PORT);
    });
  })
  .catch((error) => console.log(error));
