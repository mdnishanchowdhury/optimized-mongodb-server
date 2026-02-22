require('dotenv').config()
const app = require("./app")
const connectDB = require("./config/db");
const PORT = process.env.PORT || 5000; 

async function startServer() {
    try {
        await connectDB(process.env.MONGO_URL);
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`)
        })

    } catch (error) {
        console.error("server failed", error);
        process.exit(1);
    }
}
startServer();