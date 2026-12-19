import nodemailer from "nodemailer";
import { SITE_CONFIG } from "@/lib/site";

export interface SendPasswordResetEmailInput {
  toEmail: string;
  toName: string;
  resetUrl: string;
}

export async function sendPasswordResetEmail({
  toEmail,
  toName,
  resetUrl,
}: SendPasswordResetEmailInput): Promise<{
  ok: boolean;
  mode: "smtp" | "local" | "error";
}> {
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (!smtpUser || !smtpPass) {
    console.info(
      `[email] SMTP not configured; password reset link for ${toEmail}: ${resetUrl}`,
    );
    return { ok: true, mode: "local" };
  }

  const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT || "465");
  const fromAddress =
    process.env.EARLY_ACCESS_FROM_EMAIL?.trim() ||
    `${SITE_CONFIG.name} <${smtpUser}>`;

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number.isFinite(smtpPort) ? smtpPort : 465,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const rawFirstName = toName.trim().split(/\s+/)[0] || "there";
    const escapedFirstName = rawFirstName
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

    await transporter.sendMail({
      from: fromAddress,
      to: toEmail,
      subject: `Reset your ${SITE_CONFIG.name} password`,
      text: [
        `Hi ${rawFirstName},`,
        ``,
        `We received a request to reset the password for your ${SITE_CONFIG.name} account.`,
        `Open the link below within 30 minutes to choose a new password:`,
        ``,
        resetUrl,
        ``,
        `If you didn't request this, you can safely ignore this email.`,
      ].join("\n"),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 520px; margin: 0 auto; color: #0F172A; line-height: 1.6;">
          <h2 style="margin: 0 0 12px; font-size: 20px; color: #0F172A;">Reset your ${SITE_CONFIG.name} password</h2>
          <p style="margin: 0 0 16px; font-size: 14px; color: #475569;">
            Hi ${escapedFirstName},<br />
            We received a request to reset your ${SITE_CONFIG.name} account password. Click the button below within <strong>30 minutes</strong> to set a new password:
          </p>
          <p style="margin: 24px 0;">
            <a href="${resetUrl}" style="display: inline-block; background: #4F46E5; color: #FFFFFF; text-decoration: none; font-weight: 600; font-size: 14px; padding: 12px 22px; border-radius: 10px;">
              Reset Password
            </a>
          </p>
          <p style="margin: 0 0 12px; font-size: 12px; color: #64748B;">
            Or copy and paste this link into your browser:<br />
            <a href="${resetUrl}" style="color: #4F46E5; word-break: break-all;">${resetUrl}</a>
          </p>
          <p style="margin: 16px 0 0; font-size: 12px; color: #94A3B8;">
            If you didn&apos;t request a password reset, you can safely ignore this email.
          </p>
        </div>
      `,
    });

    return { ok: true, mode: "smtp" };
  } catch (error) {
    console.error("[email] Failed to send password reset email:", error);
    return { ok: false, mode: "error" };
  }
}
