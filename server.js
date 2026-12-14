const express = require("express");

const app = express();

const notificationRoutes = require("./routes/notificationRoutes");
const authRoutes = require("./routes/authRoutes");

const PORT = 5000;

app.use(express.json());

app.use("/",notificationRoutes);
app.use("/auth",authRoutes);

app.listen(PORT,()=>{
   console.log(`Server is running on port ${PORT}`);
});
 