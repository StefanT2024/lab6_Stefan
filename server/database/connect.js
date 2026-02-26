const mongoose = require("mongoose");
async function connectMongo() {
try {
const conn = await mongoose.connect("mongodb://localhost:27017/products_create_list");
console.log("Database connected at", conn.connection.host);
} catch (err) {
console.log("MongoDB connection error:", err.message);
process.exit(1);
}
}
module.exports = connectMongo;