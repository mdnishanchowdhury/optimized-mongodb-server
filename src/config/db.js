const { MongoClient, ServerApiVersion } = require("mongodb");

let client;
let db;

async function connectDB(uri) {
    if (db) return db;

    try {
        client = new MongoClient(uri, {
            serverApi: {
                version: ServerApiVersion.v1,
                strict: true,
                deprecationErrors: true,
            },
            maxPoolSize: 10,
        });

        await client.connect();

        db = client.db(process.env.DB_NAME || "mydatabase");

        console.log("Successfully connected to MongoDB!");
        return db;
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
}

module.exports = connectDB;