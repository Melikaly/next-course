import WelcomeTemplate from "@/emails/WelcomeTemplate";
import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST() {
  await resend.emails.send({
    from: "onboarding@resend.dev",
    to: "melikaly19@gmail.com",
    subject: "Welcome to Resend!",
    react: WelcomeTemplate({ name: "Mosh" }),
  });

  return NextResponse.json({});
}
