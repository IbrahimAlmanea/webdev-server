import mongoose from "mongoose";

export default function ConnectionRoutes(app) {
  app.get("/lab6/connection", (req, res) => {
    const connected = mongoose.connection.readyState === 1;
    res.json({
      mongo: connected,
      database: connected ? mongoose.connection.name : "not connected",
      ...(!process.env.DATABASE_CONNECTION_STRING && {
        note: "DATABASE_CONNECTION_STRING is not set; the server uses its local MongoDB default.",
      }),
    });
  });
}