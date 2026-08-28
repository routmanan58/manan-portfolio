import express from "express";

import cors from "cors";

import dotenv from "dotenv";

import mongoose from "mongoose";

import contactRoutes
  from "./routes/contact.js";


dotenv.config();


const app =
  express();


const PORT =
  process.env.PORT || 5000;


app.use(
  cors()
);


app.use(
  express.json()
);


// Health check

app.get(
  "/api/health",

  (req, res) => {

    res.json({

      success: true,

      message:
        "Portfolio server is running."

    });

  }

);


// Contact API

app.use(
  "/api/contact",
  contactRoutes
);


// MongoDB

mongoose
  .connect(
    process.env.MONGO_URI
  )

  .then(() => {

    console.log(
      "MongoDB connected successfully."
    );


    app.listen(
      PORT,

      () => {

        console.log(
          `Server running on http://localhost:${PORT}`
        );

      }

    );

  })

  .catch(
    (error) => {

      console.error(
        "MongoDB connection failed:",
        error
      );

    }
  );