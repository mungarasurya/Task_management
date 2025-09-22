// backend/middleware/auth.js
const jwt = require("jsonwebtoken");

function authenticateToken(req, res, next) {
  try {
    const authHeader = req.headers?.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) return res.status(403).json({ message: "Invalid token" });
      req.user = decoded; // attach decoded {id, role, name}
      next();
    });
  } catch (error) {
    return res.status(500).json({ message: "Auth middleware error" });
  }
}

module.exports = authenticateToken;
