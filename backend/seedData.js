// backend/seedData.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Organization from "./models/Organization.js";
import User from "./models/User.js";
import IDCard from "./models/IdCard.js";

dotenv.config();
await connectDB();

const run = async () => {
  try {
    await Organization.deleteMany({});
    await User.deleteMany({});
    await IDCard.deleteMany({});

    const orgs = await Organization.insertMany([
      { name: "Tech Solutions Pvt Ltd", email: "contact@techsol.com", address: "Mumbai", isActive: true },
      { name: "Jain College of Engineering", email: "info@jaincollege.edu", address: "Bengaluru", isActive: true },
      { name: "DreamSoft Infotech", email: "hello@dreamsoft.com", address: "Chennai", isActive: false },
    ]);

    const users = [];
    for (const [i, org] of orgs.entries()) {
      // create 3 users per org
      for (let j = 1; j <= 3; j++) {
        const u = new User({
          email: `user${i}_${j}@${org.name.replace(/\s+/g, "").toLowerCase()}.com`,
          password: "password123",
          role: j === 1 ? "Organization Admin" : "Division User",
          organizationId: org._id,
          division: `Division ${j}`,
        });
        await u.save();
        users.push(u);
      }
    }

    const idcards = [];
    for (const org of orgs) {
      for (let k = 0; k < 5; k++) {
        idcards.push({
          organizationId: org._id,
          memberName: `Member ${org.name.split(" ")[0]} ${k + 1}`,
          memberId: `MID-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
          status: k % 2 === 0 ? "Generated" : "Pending",
        });
      }
    }
    await IDCard.insertMany(idcards);

    console.log("✅ Seed completed");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

run();
