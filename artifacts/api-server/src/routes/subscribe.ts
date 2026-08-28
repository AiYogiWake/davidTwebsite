import { Router } from "express";
import nodemailer from "nodemailer";

const router = Router();

const WELCOME_HTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style>
    body { margin: 0; padding: 0; background: #0a0a0a; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #e5e5e5; }
    .wrapper { max-width: 600px; margin: 0 auto; padding: 48px 24px; }
    .header { border-bottom: 1px solid #2a2a2a; padding-bottom: 32px; margin-bottom: 40px; }
    .logo { font-size: 28px; font-weight: 900; letter-spacing: -0.05em; color: #ffffff; text-transform: uppercase; }
    .gold { color: #D4AF37; }
    h1 { font-size: 32px; font-weight: 900; text-transform: uppercase; letter-spacing: -0.03em; line-height: 1.1; margin: 0 0 16px; }
    p { font-size: 16px; line-height: 1.7; color: #999; margin: 0 0 24px; }
    .section { border-left: 3px solid #D4AF37; padding-left: 20px; margin-bottom: 32px; }
    .section-title { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.15em; color: #D4AF37; margin: 0 0 8px; }
    .section-desc { font-size: 15px; color: #ccc; margin: 0 0 12px; line-height: 1.6; }
    .btn { display: inline-block; background: #D4AF37; color: #000000; font-weight: 700; font-size: 13px; text-transform: uppercase; letter-spacing: 0.1em; padding: 14px 32px; text-decoration: none; margin-bottom: 8px; }
    .btn-outline { display: inline-block; border: 1px solid #444; color: #e5e5e5; font-weight: 700; font-size: 13px; text-transform: uppercase; letter-spacing: 0.1em; padding: 13px 32px; text-decoration: none; }
    .link { color: #D4AF37; text-decoration: none; }
    .divider { border: none; border-top: 1px solid #2a2a2a; margin: 40px 0; }
    .footer { font-size: 12px; color: #555; text-align: center; }
    .sms-box { background: #111; border: 1px solid #2a2a2a; padding: 24px; margin-top: 16px; }
    .sms-number { font-size: 22px; font-weight: 900; color: #D4AF37; letter-spacing: 0.05em; }
  </style>
</head>
<body>
  <div class="wrapper">

    <div class="header">
      <div class="logo">JEWSUS <span class="gold">/ David Townshend</span></div>
    </div>

    <h1>Welcome to the Ecosystem.</h1>
    <p>You're in. Here's everything you need to know about who David Townshend is, what he offers, and how to connect directly.</p>

    <hr class="divider" />

    <div class="section">
      <div class="section-title">The Artist</div>
      <div class="section-desc">Conscious hip-hop, biohack frequencies, and music as a performance technology. JEWSUS is the artist identity of David Townshend — stream the latest on Spotify or Apple Music.</div>
      <a class="btn-outline" href="https://open.spotify.com/artist/4jg6IGGUnrIEqL9PCXpwVq" style="display:inline-block; margin-bottom:8px;">Stream on Spotify</a>
    </div>

    <div class="section">
      <div class="section-title">The Spider Network</div>
      <div class="section-desc">An elite private membership community connecting founders, operators, and capital allocators. Deal flow, accountability, and high-caliber access — all in one room.</div>
      <a class="btn-outline" href="https://thespider.site">Explore the Spider Network</a>
    </div>

    <div class="section">
      <div class="section-title">Consulting & AI Advisory</div>
      <div class="section-desc">Strategic systems architecture, AI implementation, and media leverage for serious operators. David works with a small number of vetted clients at any given time.</div>
      <a class="btn-outline" href="https://jewsus.com/consulting-ai">View Advisory Services</a>
    </div>

    <div class="section">
      <div class="section-title">Journalism & Media</div>
      <div class="section-desc">David is a Journalist & Strategic Partner with Biohack Yourself Media, covering the frontier of human performance, health optimization, and visionary leadership.</div>
      <a class="btn-outline" href="https://jewsus.com/media">Media & Press</a>
    </div>

    <div class="section">
      <div class="section-title">Speaking & Events</div>
      <div class="section-desc">Book David for keynotes, panels, and live performances at conferences, private events, and curated gatherings.</div>
      <a class="btn-outline" href="https://jewsus.com/speaking">Speaking & Events</a>
    </div>

    <hr class="divider" />

    <p style="font-size:18px; font-weight:700; color:#fff; text-transform:uppercase; letter-spacing:-0.02em;">Ready to connect?</p>
    <p>Book a call directly — or text us to get matched through a quick Q&amp;A via SMS.</p>

    <a class="btn" href="https://jewsus.com/contact" style="display:block; text-align:center; margin-bottom:16px;">Book a Call</a>

    <div class="sms-box">
      <div class="section-title" style="margin-bottom:12px;">Prefer to text?</div>
      <p style="margin:0 0 12px; font-size:14px;">Text us to get matched through a quick Q&amp;A via SMS — plus get updates straight to your phone whenever we find the right match for you.</p>
      <div class="sms-number">Text MATCH to (786) 828-6083</div>
      <p style="margin:12px 0 0; font-size:13px; color:#666;">Or <a class="link" href="https://links.digivox.agency/qr/a0-YWkKFW68c">open a chat directly</a></p>
    </div>

    <hr class="divider" />

    <div class="footer">
      <p>David Townshend / JEWSUS &mdash; Founder, The Spider Network &mdash; Artist &mdash; Journalist</p>
      <p>You received this because you joined the ecosystem at <a class="link" href="https://jewsus.com">jewsus.com</a></p>
    </div>

  </div>
</body>
</html>
`;

router.post("/subscribe", async (req, res) => {
  const { email } = req.body;

  if (!email || typeof email !== "string" || !email.includes("@")) {
    return res.status(400).json({ error: "Valid email required" });
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const fromName = process.env.SMTP_FROM_NAME ?? "David Townshend / JEWSUS";

  if (!smtpUser || !smtpPass) {
    console.warn("[subscribe] SMTP credentials not configured — skipping email send");
    return res.json({ ok: true, sent: false });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: smtpUser, pass: smtpPass },
    });

    await transporter.sendMail({
      from: `"${fromName}" <${smtpUser}>`,
      to: email,
      subject: "Welcome to the Ecosystem — David Townshend / JEWSUS",
      html: WELCOME_HTML,
    });

    return res.json({ ok: true, sent: true });
  } catch (err) {
    console.error("[subscribe] Email send failed:", err);
    return res.status(500).json({ error: "Failed to send email" });
  }
});

export default router;
