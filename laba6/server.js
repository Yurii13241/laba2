const restify = require("restify");
const nodemailer = require("nodemailer");
const path = require("path");
require("dotenv").config();

const server = restify.createServer({
    name: "laba6-restify-mailjet"
});

server.use(restify.plugins.bodyParser());
server.use(restify.plugins.queryParser());

server.get("/*", restify.plugins.serveStatic({
    directory: path.join(__dirname, "public"),
    default: "index.html"
}));

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

server.post("/api/contact", async function (req, res) {
    const name = req.body.name;
    const email = req.body.email;
    const subject = req.body.subject;
    const message = req.body.message;

    if (!name || !email || !subject || !message) {
        res.send(400, {
            success: false,
            message: "Усі поля є обов’язковими"
        });
        return;
    }

    if (name.length < 2 || name.length > 60) {
        res.send(400, {
            success: false,
            message: "Ім’я має містити від 2 до 60 символів"
        });
        return;
    }

    if (!isValidEmail(email)) {
        res.send(400, {
            success: false,
            message: "Некоректний email"
        });
        return;
    }

    if (subject.length < 3 || subject.length > 100) {
        res.send(400, {
            success: false,
            message: "Тема має містити від 3 до 100 символів"
        });
        return;
    }

    if (message.length < 10 || message.length > 1000) {
        res.send(400, {
            success: false,
            message: "Повідомлення має містити від 10 до 1000 символів"
        });
        return;
    }

    const transporter = nodemailer.createTransport({
        host: "in-v3.mailjet.com",
        port: 587,
        secure: false,
        auth: {
            user: process.env.MAILJET_API_KEY,
            pass: process.env.MAILJET_SECRET_KEY
        }
    });

    try {
        await transporter.sendMail({
            from: `"Форма сайту" <${process.env.MAIL_FROM}>`,
            to: process.env.MAIL_TO,
            subject: `Повідомлення з сайту: ${subject}`,
            text: `Ім’я: ${name}\nEmail: ${email}\nТема: ${subject}\n\nПовідомлення:\n${message}`
        });

        res.send(200, {
            success: true,
            message: "Повідомлення успішно відправлено"
        });
    } catch (error) {
        res.send(500, {
            success: false,
            message: "Помилка відправлення листа"
        });
    }
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, function () {
    console.log(`Server is running on http://localhost:${PORT}`);
});