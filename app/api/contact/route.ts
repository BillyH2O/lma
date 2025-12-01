import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { lastName, firstName, email, message } = body;

    // Validation des champs
    if (!lastName || !firstName || !email || !message) {
      return NextResponse.json(
        { error: "Tous les champs sont requis" },
        { status: 400 }
      );
    }

    // Vérification des variables d'environnement simplifiées
    const emailUser = process.env.EMAIL_USER;
    const emailPassword = process.env.EMAIL_PASSWORD;
    const adminEmail = process.env.ADMIN_EMAIL;

    if (!emailUser || !emailPassword || !adminEmail) {
      console.error("Variables d'environnement manquantes: EMAIL_USER, EMAIL_PASSWORD, ADMIN_EMAIL");
      return NextResponse.json(
        { error: "Configuration serveur manquante" },
        { status: 500 }
      );
    }

    // Configuration du transporteur email (Gmail par défaut)
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: emailUser,
        pass: emailPassword,
      },
      tls: {
        rejectUnauthorized: false, // Ignore les certificats auto-signés (pour le développement)
      },
    });

    // Contenu de l'email
    const mailOptions = {
      from: emailUser,
      to: adminEmail,
      replyTo: email,
      subject: `Nouveau message de contact - ${firstName} ${lastName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 10px;">
            Nouveau message de contact
          </h2>
          <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Nom:</strong> ${lastName}</p>
            <p><strong>Prénom:</strong> ${firstName}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          </div>
          <div style="margin: 20px 0;">
            <h3 style="color: #374151;">Message:</h3>
            <p style="white-space: pre-wrap; background-color: #ffffff; padding: 15px; border-left: 4px solid #2563eb; border-radius: 4px;">
              ${message.replace(/\n/g, "<br>")}
            </p>
          </div>
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 12px;">
            <p>Ce message a été envoyé depuis le formulaire de contact du site LMA Industries.</p>
          </div>
        </div>
      `,
      text: `
Nouveau message de contact

Nom: ${lastName}
Prénom: ${firstName}
Email: ${email}

Message:
${message}
      `,
    };

    // Envoi de l'email
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: "Email envoyé avec succès" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Erreur lors de l'envoi de l'email:", error);
    
    // Messages d'erreur plus détaillés
    let errorMessage = "Erreur lors de l'envoi de l'email";
    
    if (error instanceof Error) {
      // Erreurs spécifiques de nodemailer
      if (error.message.includes("Invalid login")) {
        errorMessage = "Erreur d'authentification SMTP. Vérifiez vos identifiants.";
      } else if (error.message.includes("ECONNREFUSED") || error.message.includes("ETIMEDOUT")) {
        errorMessage = "Impossible de se connecter au serveur SMTP. Vérifiez votre connexion internet.";
      } else if (error.message.includes("ENOTFOUND")) {
        errorMessage = "Serveur SMTP introuvable. Vérifiez la configuration.";
      } else {
        errorMessage = `Erreur: ${error.message}`;
      }
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

