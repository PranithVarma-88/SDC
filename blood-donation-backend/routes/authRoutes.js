const express = require('express');
const router = express.Router();
const pool = require('../db');

// Lazy-load nodemailer only when available. If missing, email sending will be skipped.
let nodemailerAvailable = false;
let nodemailer;
function tryLoadNodemailer(){
  if (nodemailerAvailable || nodemailer) return;
  try {
    nodemailer = require('nodemailer');
    nodemailerAvailable = true;
  } catch (e) {
    nodemailerAvailable = false;
    nodemailer = null;
    console.warn('nodemailer not available; signup emails will be skipped');
  }
}

async function createTestTransport() {
  // legacy compatibility: not used anymore
  return null;
}

// Create transporter: prefer configured SMTP (production), otherwise Ethereal for dev
async function createTransporter() {
  try {
    tryLoadNodemailer();
    if (!nodemailerAvailable) return null;

    // If SMTP config provided in env, use it
    const host = process.env.SMTP_HOST;
    const port = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : undefined;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const secure = (process.env.SMTP_SECURE || 'false').toLowerCase() === 'true';

    if (host && user) {
      return nodemailer.createTransport({
        host,
        port: port || 587,
        secure: !!secure,
        auth: user && pass ? { user, pass } : undefined,
      });
    }

    // fallback: ethereal test account (development)
    const testAccount = await nodemailer.createTestAccount();
    return nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });
  } catch (err) {
    console.error('Failed to create transporter:', err);
    return null;
  }
}

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
  try {
    const { role, email, name, age, blood_group, city } = req.body;
    if (!role || !email || !name) {
      return res.status(400).json({ error: 'role, email and name are required' });
    }

    const query = `
      INSERT INTO users (role, email, name, age, blood_group, city)
      VALUES ($1,$2,$3,$4,$5,$6)
      RETURNING *
    `;
    const values = [role, email, name, age || null, blood_group || null, city || null];
    const result = await pool.query(query, values);

    // send welcome email via configured SMTP (if provided) or Ethereal fallback
    const transporter = await createTransporter();
    let emailPreview = null;
    try {
      if (transporter) {
        const info = await transporter.sendMail({
          from: process.env.SMTP_FROM || 'no-reply@blood-donation.local',
          to: email,
          subject: 'Welcome to Blood Donation',
          text: `Hi ${name},\n\nThanks for signing up as a ${role}. We will contact you when needed.`,
          html: `<p>Hi <strong>${name}</strong>,</p><p>Thanks for signing up as a <strong>${role}</strong>. We will contact you when needed.</p>`,
        });

        // If using Ethereal, nodemailer provides preview URL
        if (nodemailer && typeof nodemailer.getTestMessageUrl === 'function') {
          emailPreview = nodemailer.getTestMessageUrl(info) || null;
        }

        console.log('Signup email sent. Preview URL:', emailPreview, 'messageId:', info.messageId);
      } else {
        console.warn('No transporter available; skipping signup email');
      }
    } catch (mailErr) {
      console.error('Failed to send signup email:', mailErr && mailErr.message ? mailErr.message : mailErr);
    }

    res.status(201).json({ message: 'User registered', user: result.rows[0], emailPreview });
  } catch (err) {
    console.error('Error in /auth/signup:', err.message || err);
    res.status(500).json({ error: 'Internal Server Error', details: err.message });
  }
});

// POST /api/auth/signin (email only)
router.post('/signin', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'email required' });
    const result = await pool.query('SELECT * FROM users WHERE email=$1', [email]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'Signed in', user: result.rows[0] });
  } catch (err) {
    console.error('Error in /auth/signin:', err.message || err);
    res.status(500).json({ error: 'Internal Server Error', details: err.message });
  }
});

module.exports = router;
