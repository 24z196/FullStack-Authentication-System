-- Speed up login
CREATE INDEX idx_users_email ON users(email);

-- Role-based queries
CREATE INDEX idx_users_role ON users(role);
