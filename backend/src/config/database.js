import mongoose from "mongoose"
import dotenv from  "dotenv"
import dns from "dns"
dotenv.config();

dns.setServers(["8.8.8.8", "1.1.1.1"]);
dns.setDefaultResultOrder("ipv4first");

const dbConnect =async()=>{
    const mongoUri = process.env.MONGODB_URI

    if (!mongoUri) {
        console.log("Error while connecting database: MONGODB_URI is missing in .env");
        return;
    }

    await mongoose.connect(mongoUri, {
        serverSelectionTimeoutMS: 10000,
    })
    .then(()=>{
        console.log(`MONGOdB connected successfully`);
    })
    .catch((error)=>{
        if (error?.code === "ECONNREFUSED" && error?.syscall === "querySrv") {
            console.log("MongoDB DNS SRV lookup failed. Change your network/DNS or use a non-SRV MongoDB URI from Atlas.");
        }

        console.log(`Error while connecting database:${error}`);
    })
}

export  default dbConnect
