import { NextResponse } from "next/server";
import pool from "../../lib/db";
import { v4 as uuidv4 } from "uuid"; // Import UUID generator
import nodemailer from "nodemailer";

export async function POST(req: Request) {
    try {
        const { name, email, message } = await req.json();

        // Ensure the Help table exists
        const createTableQuery = `
        CREATE TABLE IF NOT EXISTS Help (
            id UUID PRIMARY KEY,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            message TEXT NOT NULL,
            createdAt TIMESTAMPTZ DEFAULT NOW()
        );
        `;
        await pool.query(createTableQuery);

        // ✅ Generate UUID in Node.js
        const id = uuidv4();

        // Insert form data with generated UUID
        const insertQuery = `
        INSERT INTO Help (id, name, email, message)
        VALUES ($1, $2, $3, $4)
        RETURNING *;
        `;
        const values = [id, name, email, message];

        const result = await pool.query(insertQuery, values);

        // ✅ SEND EMAIL AFTER SUCCESSFUL INSERTION
        const transporter = nodemailer.createTransport({
            host: "mail.cedroadventures.com",
            port: 465,
            secure: true,
            auth: {
                user: "admin@cedroadventures.com",
                pass: "RVlL_j^R-m-SgbZ.",
            },
        });

        // respond to client
        // await transporter.sendMail({
        //     from: '"Cedro Adventures" <help@cedroadventures.com>',
        //     to: email,
        //     subject: "Thank You for Contacting Us!",
        //     text: `Hello ${name},\n\nThank you for reaching out. We have received your message and are working on it. We will get back to you shortly.\n\nBest regards,\nHelp Desk Support,\nCedro Adventures`,
        // });

        // notify Help Desk Team
        await transporter.sendMail({
            from: '"Cedro Adventures Admin" <help@cedroadventures.com>',
            to: "help@cedroadventures.com",
            subject: `${name} | ${email} Needs Help!`,
            text: `Hello Admin,\n\n${name} needs your help.\n\n${name} has sent the message:\n"${message}"\n\nCustomer Care,\nHelp Desk Support,\nCedro Adventures`,
        });

        return NextResponse.json({ success: true, data: result.rows[0] });
    } catch (error) {
        console.error("Database or Email error:", error);
        return NextResponse.json({ error: "Database or Email error" }, { status: 500 });
    }
}
