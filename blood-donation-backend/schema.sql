-- Schema for blood-donation project

CREATE TABLE IF NOT EXISTS donors (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  age INTEGER NOT NULL,
  blood_group VARCHAR(5) NOT NULL,
  location TEXT NOT NULL,
  last_donation DATE,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS blood_requests (
  id SERIAL PRIMARY KEY,
  hospital_name TEXT NOT NULL,
  blood_group VARCHAR(5) NOT NULL,
  units_required INTEGER NOT NULL,
  location TEXT,
  created_at TIMESTAMP DEFAULT now()
);
