import "dotenv/config";
import express from "express";
import apiRoute from "./modules/api/route.js";
const app = express();
const PORT = 2001;

app.use("/api", apiRoute);
app.use((err, req, res, next) => {
    console.error("error===>",err);

    res.status(err.statusCode || 500).json({
        status: err.status || 'error',
        message: err.message || 'Something went wrong'
    });
});
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
