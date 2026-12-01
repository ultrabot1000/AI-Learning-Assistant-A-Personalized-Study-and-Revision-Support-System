const jwt = require("jsonwebtoken");
const db = require("../config/db");

module.exports = async function authenticate(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const [scheme, token] = header.split(" ");
    if (scheme !== "Bearer" || !token) {
      return res.status(401).json({ error: "Authentication required." });
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const result = await db.query(
      "SELECT id, email, full_name, role FROM users WHERE id = $1 AND token_version = $2",
      [payload.sub, payload.ver]
    );
    if (!result.rowCount) {
      return res.status(401).json({ error: "Session is invalid or has expired." });
    }
    req.user = result.rows[0];
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return res.status(401).json({ error: "Invalid or expired token." });
    }
    next(error);
  }
};
