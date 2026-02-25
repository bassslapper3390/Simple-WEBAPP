// MySQL config for XAMPP (default settings)
module.exports = {
  db: {
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'auth_webapp'
  },
  session: {
    secret: 'your-secret-key-change-in-production',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 24 * 60 * 60 * 1000 } // 24 hours
  }
};
