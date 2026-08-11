const express = require("express");

const app = express();

const notificationRoutes = require("./routes/notificationRoutes");

const PORT = 5000;

app.use(express.json());

app.use("/",notificationRoutes);

app.listen(PORT,()=>{
   console.log(`Server is running on port ${PORT}`);
});
 