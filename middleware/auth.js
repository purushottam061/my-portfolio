require('dotenv').config();

function requireAuth(req, res, next) {
  const token = req.headers['x-auth-token'];
  if (!token || token !== process.env.ADMIN_TOKEN) {
    return res.status(401).json({ error: 'Unauthorized. Valid token required.' });
  }
  next();
}

module.exports = requireAuth;