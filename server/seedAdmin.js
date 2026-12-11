const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const User = require("./models/User");

dotenv.config();

mongoose.connect(process.env.MONGODB_URI);

const createAdmin = async () => {
    try {
        const adminExists = await User.findOne({
            email: "admin@eventhive.com",
        });

        if (adminExists) {
            console.log("Admin already exists!");
            process.exit();
        }

        const hashedPassword = await bcrypt.hash("admin123", 10);

        const admin = await User.create({
            name: "Admin",
            email: "admin@eventhive.com",
            password: hashedPassword,
            role: "admin",
            isVerified: true,
        });

        console.log(" Admin Created Successfully");
        console.log("Email:", admin.email);
        //console.log("Password: admin123");

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

createAdmin();