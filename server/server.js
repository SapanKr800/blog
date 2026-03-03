const dns = require("dns");
// Force use of Google Public DNS
dns.setServers(["8.8.8.8","8.8.4.4"]);


const app = require('./src/app')
const connectDB = require('./src/DB/db')
require("dotenv").config();
connectDB()

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});