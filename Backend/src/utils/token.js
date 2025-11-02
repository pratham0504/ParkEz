const jwt = require("jsonwebtoken");

function ensureJwtSecret() {
  if (!process.env.JWT_SECRET) {
    // Fail fast with a clear message so callers can handle it
    throw new Error(
      "JWT_SECRET is not set. Please set the JWT_SECRET environment variable before generating tokens."
    );
  }
}

exports.generateToken = (user) => {
  ensureJwtSecret();
  return jwt.sign(
    { id: user._id, name: user.name, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

exports.authenticateToken = (token) => {
  ensureJwtSecret();
  return jwt.verify(token, process.env.JWT_SECRET);
};
