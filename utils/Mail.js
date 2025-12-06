const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: 'chapbin2009@gmail.com',
      pass: 'aaqkbmpfbefvfokc'
    }
  });

module.exports = { transporter };
