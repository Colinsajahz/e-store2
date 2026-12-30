import { NextRequest, NextResponse } from "next/server";
import { requestSwooApi } from "../../../../lib/auth/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const confirmPassword = String(body.confirmPassword || "");

    if (!name || !email || !password || !confirmPassword) {
      return NextResponse.json(
        { success: false, message: "Please complete all required fields." },
        { status: 400 },
      );
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { success: false, message: "Passwords do not match." },
        { status: 400 },
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { success: false, message: "Password must contain at least 8 characters." },
        { status: 400 },
      );
    }

    const result = await requestSwooApi("/api/auth/register", {
      name,
      email,
      password,
    });

    if (!result.success) {
      return NextResponse.json(result, { status: 400 });
    }

    const response = NextResponse.json({
      success: true,
      message: "Your account has been created.",
      authenticated: Boolean(result.token),
      user: result.user ?? null,
    });

    if (result.token) {
      response.cookies.set("access_token", result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
    }

    return response;
  } catch {
    return NextResponse.json(
      { success: false, message: "Unable to connect to the registration service." },
      { status: 500 },
    );
  }
}