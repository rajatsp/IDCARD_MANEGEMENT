import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Access Denied: No Token Provided" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "your_secret_key_here");

    req.user = decoded; // includes id, role, division
    next();
  } catch (error) {
    console.error("❌ JWT Verification Error:", error.message);
    res.status(403).json({ message: "Invalid or Expired Token" });
  }
};
