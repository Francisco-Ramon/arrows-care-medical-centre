import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";

interface EnquiryPayload {
  name?: string;
  phone?: string;
  email?: string;
  subject?: string;
  message?: string;
}

// In-memory rate limiting: max 5 enquiries per IP per 10 minutes.
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  if (!record || record.resetAt < now) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return false;
  }
  if (record.count >= 5) return true;
  record.count += 1;
  return false;
}

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many enquiries sent from this network. Please call us directly." },
        { status: 429 },
      );
    }

    const body: EnquiryPayload = await req.json().catch(() => ({}));
    const { name, phone, email, subject, message } = body;

    // Validation
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json({ error: "Full name is required." }, { status: 400 });
    }
    if ((!phone || phone.trim().length === 0) && (!email || email.trim().length === 0)) {
      return NextResponse.json(
        { error: "Please provide either a telephone number or an email address." },
        { status: 400 },
      );
    }
    if (!message || typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json(
        { error: "Message must be at least 10 characters long." },
        { status: 400 },
      );
    }

    // Sanitize strings
    const cleanEnquiry = {
      id: `enq_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      receivedAt: new Date().toISOString(),
      name: name.trim().slice(0, 100),
      phone: (phone || "").trim().slice(0, 30),
      email: (email || "").trim().slice(0, 100),
      subject: (subject || "General Enquiry").trim().slice(0, 100),
      message: message.trim().slice(0, 2000),
      status: "new",
    };

    // Best-effort local file log for dev; on Cloudflare Workers (no persistent fs),
    // log to Worker console and return 201 so WhatsApp/Email delivery proceeds cleanly.
    try {
      const logDir = path.join(process.cwd(), ".data");
      await fs.mkdir(logDir, { recursive: true });
      const logFile = path.join(logDir, "enquiries.json");

      let current: unknown[] = [];
      try {
        const existing = await fs.readFile(logFile, "utf-8");
        current = JSON.parse(existing);
      } catch {
        current = [];
      }
      current.push(cleanEnquiry);
      await fs.writeFile(logFile, JSON.stringify(current, null, 2), "utf-8");
    } catch {
      console.info("Enquiry received (no persistent filesystem):", cleanEnquiry.id);
    }

    return NextResponse.json({ success: true, id: cleanEnquiry.id }, { status: 201 });
  } catch (err) {
    console.error("Enquiry submission error:", err);
    return NextResponse.json(
      { error: "Internal server error. Please contact the hospital by telephone." },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    const logFile = path.join(process.cwd(), ".data", "enquiries.json");
    const existing = await fs.readFile(logFile, "utf-8");
    const list = JSON.parse(existing);
    return NextResponse.json({ enquiries: Array.isArray(list) ? list.reverse() : [] });
  } catch {
    return NextResponse.json({ enquiries: [] });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const { id, status } = body as { id?: string; status?: string };
    if (!id || !status) {
      return NextResponse.json({ error: "Missing id or status" }, { status: 400 });
    }
    const logFile = path.join(process.cwd(), ".data", "enquiries.json");
    const existing = await fs.readFile(logFile, "utf-8");
    const list = JSON.parse(existing) as Array<{ id: string; status: string }>;
    const updated = list.map((item) => (item.id === id ? { ...item, status } : item));
    await fs.writeFile(logFile, JSON.stringify(updated, null, 2), "utf-8");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Unable to update enquiry" }, { status: 500 });
  }
}

