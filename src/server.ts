import express from "express";
import userRoutes from "./routes/userRoutes.js";

const PORT = process.env.PORT || 5000;

// Express setup
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.use(userRoutes);

export default app;