const nodemailer=require('nodemailer')
const transporter = nodemailer.createTransport({
  service: 'outlook', // Vous pouvez utiliser d'autres services
  auth: {
    user: 'jihen.chaouachi@outlook.com', // Remplacez par votre email
    pass: 'AZerty123' // Remplacez par votre mot de passe d'application
  }
});
const mailOptions = {
  from: 'jihen.chaouachi@outlook.com',
  to: 'jihen.chaouachi@outlook.com', // Remplacez par l'email du destinataire
  subject: 'Test d\'envoi d\'email avec Node.js',
  text: 'Bonjour! Ceci est un email de test envoyé depuis Node.js.'
};
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log('Erreur:', error);
  } else {
    console.log('Email envoyé avec succès:', info.response);
  }
})
