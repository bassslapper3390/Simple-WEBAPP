// Require user to be logged in
function requireAuth(req, res, next) {
  if (req.session?.userId) {
    next();
  } else {
    res.redirect('/login');
  }
}

// Require user to have admin role
function requireAdmin(req, res, next) {
  if (req.session?.role === 'admin') {
    next();
  } else {
    res.status(403).send('Access denied. Admin only.');
  }
}

module.exports = { requireAuth, requireAdmin };
