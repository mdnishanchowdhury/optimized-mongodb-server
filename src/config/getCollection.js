const connectDB = require("./db");

async function getCollection(name) {
    try {
        const db = await connectDB(process.env.MONGO_URI);
        return db.collection(name);
    } catch (error) {
        console.error(`Failed to get collection "${name}":`, error.message);
        throw error;
    }
}

module.exports = getCollection;