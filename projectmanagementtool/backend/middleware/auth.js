require("dotenv").config();
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "projectmanagementtool_secret_key";

module.exports = function (req, res, next) {
  const authHeader = req.headers["authorization"];

  if (!authHeader)
    return res.status(401).json({ error: "No token provided" });

  // Expect header:  Bearer <token>
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7)
    : authHeader;

  if (!token)
    return res.status(401).json({ error: "Invalid token format" });

  const JWT_SECRET = process.env.JWT_SECRET || "projectmanagementtool_secret_key";

//   const JWT_SECRET = process.env.JWT_SECRET || "projectmanagementtool_secret_key";

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      console.error("JWT verify error:", err && err.message);
      return res.status(403).json({ error: "Invalid or expired token" });
    }

    req.user = decoded.id;
    next();
  });
};
