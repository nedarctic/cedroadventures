import { NextResponse } from "next/server";
import pool from "../../lib/db";
import { v4 as uuidv4 } from "uuid"; // UUID generator
import nodemailer from "nodemailer";

export async function POST(req: Request) {
    try {
        const { name, email, fromDate, toDate, destinations, customDestination } = await req.json();

        // ✅ Ensure the Bookings table exists
        const createTableQuery = `
        CREATE TABLE IF NOT EXISTS Bookings (
            id UUID PRIMARY KEY,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            fromDate DATE NOT NULL,
            toDate DATE NOT NULL,
            destinations TEXT[],
            customDestination TEXT,
            createdAt TIMESTAMPTZ DEFAULT NOW()
        );
        `;
        await pool.query(createTableQuery);

        // ✅ Generate UUID
        const id = uuidv4();

        // ✅ Insert booking data
        const insertQuery = `
        INSERT INTO Bookings (id, name, email, fromDate, toDate, destinations, customDestination)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *;
        `;
        const values = [id, name, email, fromDate, toDate, destinations, customDestination];

        const result = await pool.query(insertQuery, values);

        // ✅ Send email confirmation
        const transporter = nodemailer.createTransport({
            host: "mail.cedroadventures.com",
            port: 465,
            secure: true,
            auth: {
                user: "admin@cedroadventures.com",
                pass: "RVlL_j^R-m-SgbZ.",
            },
        });

        // await transporter.sendMail({
        //     from: '"Cedro Adventures" <bookings@cedroadventures.com>',
        //     to: email,
        //     subject: "Booking Confirmation - Cedro Adventures",
        //     text: `Hello ${name},

        //         Your booking has been received!

        //         Destinations: ${destinations.join(", ") || "None"}
        //         Custom Destination: ${customDestination || "None"}
        //         From: ${fromDate}
        //         To: ${toDate}

        //         We will contact you again shortly.

        //         Best,
        //         Bookings Desk Support
        //         Cedro Adventures`,
        //     html: `
        //         <p>Hello ${name},</p>
        //         <p>Your booking has been <strong>received</strong>!</p>
        //         <ul>
        //         <li><b>Destinations:</b> ${destinations.join(", ") || "None"}</li>
        //         <li><b>Custom Destination:</b> ${customDestination || "None"}</li>
        //         <li><b>From:</b> ${fromDate}</li>
        //         <li><b>To:</b> ${toDate}</li>
        //         </ul>
        //         <p>We will contact you again shortly.</p>
        //         <p>Best,<br/>Bookings Desk Support<br/>Cedro Adventures</p>
        //     `
        // });


        // notify admin
        await transporter.sendMail({
            from: '"Cedro Adventures Admin" <admin@cedroadventures.com>',
            to: "bookings@cedroadventures.com",
            subject: `New Trip booking from ${name}`,
            text: `Hello Bookings Desk Team,\n\n${name} | ${email} just booked a trip.\n\n${name} wants to visit:\n${destinations.join(", ")
                || "None"}\nCustom Destination: ${customDestination || "None"}\nFrom: ${fromDate}\nTo: ${toDate}\n\nAdmin,\nCedro Adventures`,
            html: `
                <p>Hello Bookings Desk Team,</p>
                <p><strong>${name}</strong> just booked a trip.</p>
                <ul>
                <li>Destinations: ${destinations.join(", ") || "None"}</li>
                <li>Custom Destination: ${customDestination || "None"}</li>
                <li>From: ${fromDate}</li>
                <li>To: ${toDate}</li>
                </ul>
                <p>Admin,<br/>Cedro Adventures</p>
            `
        });

        return NextResponse.json({ success: true, data: result.rows[0] });
    } catch (error) {
        console.error("Database or Email error:", error);
        return NextResponse.json({ error: "Database or Email error" }, { status: 500 });
    }
}
