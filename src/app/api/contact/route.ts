import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Validate inputs
    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json(
        { success: false, error: "Please enter your name." },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || !email.trim() || !email.includes("@")) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { success: false, error: "Please enter your message." },
        { status: 400 }
      );
    }

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

    if (!accessKey || accessKey === "YOUR_ACCESS_KEY_HERE" || !accessKey.trim()) {
      return NextResponse.json(
        {
          success: false,
          error: "Contact service is not fully configured. Please set a valid WEB3FORMS_ACCESS_KEY in .env.local.",
        },
        { status: 500 }
      );
    }

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey.trim(),
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        subject: `New Portfolio Contact Message from ${name.trim()}`,
        from_name: "Gaurika Portfolio Contact Form",
      }),
    });

    const contentType = response.headers.get("content-type");
    let data: { success?: boolean; message?: string } | null = null;
    if (contentType && contentType.includes("application/json")) {
      try {
        data = await response.json();
      } catch {
        data = null;
      }
    }

    if (data && data.success) {
      return NextResponse.json({
        success: true,
        message: "Message sent successfully!",
      });
    }

    if (response.status === 403) {
      return NextResponse.json(
        {
          success: false,
          error: data?.message || "Web3Forms Access Key rejected (403 Forbidden). Please check your email for a verification link from Web3Forms, or generate a fresh key on web3forms.com.",
        },
        { status: 403 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: data?.message || `Email service error (${response.status}). Please verify your WEB3FORMS_ACCESS_KEY in .env.local.`,
      },
      { status: 400 }
    );
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Internal Server Error";
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}
