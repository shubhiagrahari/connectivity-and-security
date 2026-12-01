

const express = require("express");

const cors = require("cors");

const app = express();
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

app.use(helmet());

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
});

app.use(limiter);
app.use(cors());
app.use(express.json());

const internshipRoutes = require("./routes/internshipRoutes");
app.use(express.static("FRONTEND"));

app.use("/api/internships", internshipRoutes);

app.listen(3000, () => {
  console.log("Server Running");
});
const pool = require("./config/db");

pool.connect()
  .then(() => console.log("PostgreSQL Connected"))
  .catch(err => console.log(err));

  

 


