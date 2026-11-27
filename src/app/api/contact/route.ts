import { NextResponse } from "next/server";
import { sendContactMail } from "@/lib/cms/queries";
import type { ContactPayload } from "@/lib/cms/types";

/**
 * A kapcsolati űrlap végpontja. A böngésző ide küld, a szerver pedig
 * továbbítja a WordPress `send-mail` végpontjának (így a CMS címe nem kerül ki a kliensre).
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?\d{6,15}$/;

export async function POST(request: Request) {
  let body: Partial<ContactPayload>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Érvénytelen kérés." }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  const captcha = body.captcha ?? "";

  if (
    !name ||
    !EMAIL_RE.test(email) ||
    !PHONE_RE.test(phone.replace(/\s+/g, "")) ||
    !message ||
    !captcha
  ) {
    return NextResponse.json(
      { message: "Kérjük, töltse ki helyesen az összes mezőt." },
      { status: 422 },
    );
  }

  try {
    await sendContactMail({ name, email, phone, message, captcha });
    return NextResponse.json({ ok: true });
  } catch (err) {
    const status =
      err instanceof Error && "status" in err && typeof err.status === "number"
        ? err.status
        : 502;
    return NextResponse.json(
      {
        message:
          err instanceof Error && err.message
            ? err.message
            : "Hiba történt az üzenet küldése közben",
      },
      { status: status >= 400 && status < 600 ? status : 502 },
    );
  }
}
