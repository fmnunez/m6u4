const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
router.post('/contacto', async (req, res) => {
 try {
 const { nombre, email, telefono, mensaje } = req.body;
 const mail = {
 to: 'contacto@ejemplo.com',
 subject: 'Contacto desde formulario M6U4',
 html: `${nombre} se contacto a traves de la web.<br>Email: ${email}<br>Telefono: ${telefono}<br>Mensaje: ${mensaje}`
 };
 const transport = nodemailer.createTransport({
 host: process.env.SMTP_HOST,
 port: process.env.SMTP_PORT,
 auth: {
 user: process.env.SMTP_USER,
 pass: process.env.SMTP_PASS
 }
 });
 await transport.sendMail(mail);
 res.status(201).json({ error: false, message: 'Mensaje enviado correctamente' });
 } catch (error) {
 console.error(error);
 res.status(500).json({ error: true, message: 'Ocurrio un error al intentar enviar el mensaje' });
 }
});
module.exports = router;
