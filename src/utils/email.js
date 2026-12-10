import Mailgen from "mailgen";
import nodemailer from "nodemailer";

const sendEmail = async (options) => {

    const mailGenerator = new Mailgen({
        theme: "default",
        product: {
            name: "Project Management Platform",
            link: "https://projectmanagementplatform.com"
        }
    });


    const emailTextual = mailGenerator.generatePlaintext(options.mailgenContent);

    const emailHTML = mailGenerator.generate(options.mailgenContent);


    const transporter = nodemailer.createTransport({
        host: process.env.MAILTRAP_SMTP_HOST,
        port: process.env.MAILTRAP_SMTP_PORT,
        auth: {
            user: process.env.MAILTRAP_SMTP_USER,
            pass: process.env.MAILTRAP_SMTP_PASS
        }
    })

    const mail = {
        from: `"Project Management Platform" <${process.env.MAILTRAP_SMTP_USER}>`,
        to: options.email,
        subject: options.subject,
        text: emailTextual,
        html: emailHTML
    }

    try {

        await transporter.sendMail(mail);

    } catch (error) {
        console.error("Error sending email:", error);
        throw error;
    }
}

const emailVerificationMailgenContent = (username, verificationUrl) => {
    return {
        body: {
            name: username,
            intro: "Welcome! We're excited to have you on board.",
            action: {
                instructions: "To verify your email, please click the button below:",
                button: {
                    color: "#22BC66",
                    text: "Verify Email",
                    link: verificationUrl
                }
            },
            outro: "If you did not sign up for this account, please ignore this email."
        }
    }
}


const forgotPasswordMailgenContent = (username, passwordResetUrl) => {
    return {
        body: {
            name: username,
            intro: "You have requested to reset your password.",
            action: {
                instructions: "To reset your password, please click the button below:",
                button: {
                    color: "#FF0000",
                    text: "Reset Password",
                    link: passwordResetUrl
                }
            },
            outro: "If you did not request a password reset, please ignore this email."
        }
    }
} 


export { emailVerificationMailgenContent, forgotPasswordMailgenContent, sendEmail };