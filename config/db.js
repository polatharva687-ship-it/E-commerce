import mongoose from "mongoose";

let cached = global.mongoose

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null }
}

async function connectDB() {
    
    if (cached.conn) {
        return cached.conn
    } 

    if (!cached.promise) {
        const opts = {
            bufferCommands: false
        }

        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI is not set in environment variables")
        }

        cached.promise = mongoose.connect(process.env.MONGODB_URI, opts).then((mongooseInstance) => {
            return mongooseInstance
        })
    } 

    try {
        cached.conn = await cached.promise
        return cached.conn
    } catch (error) {
        // Clear failed promise so the next request can retry a fresh connection.
        cached.promise = null
        throw error
    }

}

export default connectDB