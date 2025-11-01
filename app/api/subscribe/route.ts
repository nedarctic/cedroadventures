import { NextResponse } from "next/server";
import pool from "../../lib/db";
import nodemailer from "nodemailer";
import { v4 as uuidv4 } from "uuid"; // Generate unique IDs

export async function POST(req: Request) {
    try {
        const { email } = await req.json();

        if (!email) {
            return NextResponse.json({ error: "Email is required" }, { status: 400 });
        }

        // ✅ Ensure the "Newsletter" table exists
        const createTableQuery = `
        CREATE TABLE IF NOT EXISTS Newsletter (
            id UUID PRIMARY KEY,
            email TEXT UNIQUE NOT NULL,
            createdAt TIMESTAMPTZ DEFAULT NOW()
        );`;
        await pool.query(createTableQuery);

        // ✅ Insert Email
        const id = uuidv4();
        const insertQuery = `INSERT INTO Newsletter (id, email) VALUES ($1, $2) ON CONFLICT (email) DO NOTHING RETURNING *;`;
        const values = [id, email];

        const result = await pool.query(insertQuery, values);
        if (result.rowCount === 0) {
            return NextResponse.json({ error: "Email already subscribed" }, { status: 409 });
        }

        // ✅ Email Configuration
        const transporter = nodemailer.createTransport({
            host: "mail.cedroadventures.com",
            port: 465,
            secure: true,
            auth: {
                user: "admin@cedroadventures.com",
                pass: "RVlL_j^R-m-SgbZ.",
            },
        });

        // ✅ Confirmation Email to Subscriber
        await transporter.sendMail({
            from: '"Cedro Adventures" <admin@cedroadventures.com>',
            to: email,
            subject: "🎉 Welcome to Cedro Adventures Newsletter!",
            text: `Hello,\n\nThank you for subscribing to Cedro Adventures' newsletter! Stay tuned for the latest travel updates and exclusive offers.\n\nBest regards,\nCedro Adventures`,
        });

        // ✅ Notification Email to Admin
        await transporter.sendMail({
            from: '"Cedro Adventures" <admin@cedroadventures.com>',
            to: "newslettersubscriptions@cedroadventures.com",
            subject: "📩 New Newsletter Subscription",
            text: `Hello Marketing Team,\n\nA new user has subscribed to the Cedro Adventures newsletter.\n\nEmail: ${email}`,
        });

        return NextResponse.json({ success: true, message: "Subscription successful!" });
    } catch (error) {
        console.error("Database or Email error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
