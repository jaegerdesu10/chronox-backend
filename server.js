const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

app.post('/send-email', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  // Configure your email transport
  const transporter = nodemailer.createTransport({
    service: 'gmail', // or another email service
    auth: {
      user: 'jaegerdesu10@gmail.com',       // replace with your email
      pass: 'mqhz icjx zafw zqxt' // use app password for Gmail
    }
  });

  const mailOptions = {
    from: email,
    to: 'jaegerdesu10@gmail.com',  // where you want to receive messages
    replyTo: email,
    subject: `New Contact Form Message from ${name}`,
    text: message
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ message: 'Email sent successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to send email.' });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
