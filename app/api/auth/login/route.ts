import { NextRequest, NextResponse } from "next/server";
import { requestSwooApi } from "../../../../lib/auth/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: "Email and password are required." },
        { status: 400 },
      );
    }

    const result = await requestSwooApi("/api/auth/login", {
      email,
      password,
    });

    if (!result.success) {
      return NextResponse.json(result, { status: 401 });
    }

    if (!result.token) {
      return NextResponse.json(
        {
          success: false,
          message:
            "incorrect credentials please make sure you enter real infoormations or try forget password!",
        },
        { status: 502 },
      );
    }

    const response = NextResponse.json({
      success: true,
      message: "Login successful.",
      user: result.user ?? null,
    });

    response.cookies.set("access_token", result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch {
    return NextResponse.json(
      { success: false, message: "Unable to connect to the authentication service." },
      { status: 500 },
    );
  }
}