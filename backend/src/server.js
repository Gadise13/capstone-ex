const path = require("path");

require("dotenv").config({
    path: path.join(__dirname, ".env"),
});
const app = require('./app');

const PORT = process.env.PORT || 5500;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    
    app.use("/api/profile", require("./routes/profile"));
});