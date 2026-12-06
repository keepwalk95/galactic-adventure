
import cds from '@sap/cds';
import nodemailer from 'nodemailer';

let transporter;

/**
 * Sends a welcome email to a newly created spacefarer.
 * @param {Object} spacefarer - The newly created spacefarer's data. 
 * @returns {Promise} The email delivery operation restult.
 */
export async function sendWelcomeEmail(spacefarer) {

    const config = cds.env.requires.mail;

    if (!config?.host || !config?.from) {
        throw new Error('Mail configuration is missing.');
    }

    // Initialize the SMTP transporter once and reuse it for subsequent emails
    transporter ??= nodemailer.createTransport({
        host: config.host,
        port: config.port,
        secure: config.secure
    });

    return transporter.sendMail({
        from: config.from,
        to: spacefarer.emailAddress,
        subject: 'Welcome to the Galactic Adventure!',
        text: [
            `Dear ${spacefarer.firstName},`,
            '',
            'Congratulations on becoming a Galactic Spacefarer!',
            '',
            'Your cosmic adventure among the stars begins now.',
            '',
            `Stardust Collection: ${spacefarer.stardustCollection}`,
            `Wormhole Navigation Skill: ${spacefarer.wormholeNavigationSkill}`,
            '',
            'May your journey be filled with extraordinary discoveries.',
            '',
            'The Galactic Academy'
        ].join('\n')
    });
}
