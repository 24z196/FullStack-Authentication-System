INSERT INTO users (full_name, email, password_hash, role)
VALUES
(
  'Admin User',
  'admin@b2b.com',
  '$2a$10$dummyhashedpassword',
  'ADMIN'
),
(
  'Test User',
  'user@b2b.com',
  '$2a$10$dummyhashedpassword',
  'USER'
);
