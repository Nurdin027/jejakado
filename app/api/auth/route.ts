import db from "@/lib/db";
import {NextResponse} from "next/server";
import bcrypt from "bcrypt";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const user = await db.user.findFirst({
      where: {username: body.username},
    });
    const compared = await bcrypt.compare(body.password, user?.hashed_password || "")
    if (!user || !compared) {
      return NextResponse.json({
        success: false,
        message: "Invalid username or password",
        data: {}
      }, {status: 401});
    }
    // delete user.hashed_password;
    return NextResponse.json({
      success: true,
      message: "welcome back!",
      data: user
    });
  } catch (error) {
    console.log("[BANNERS_POST]", error);
    return new NextResponse("Internal error", {status: 500});
  }
}