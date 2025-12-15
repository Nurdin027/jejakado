import db from "@/lib/db";
import {NextResponse} from "next/server";
import bcrypt from 'bcrypt';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const salt = await bcrypt.genSalt(13)
    const hashed = await bcrypt.hash(body.password, salt)
    const user = await db.user.create({
      data: {
        username: body.username,
        hashed_password: hashed,
        email: body.email || ""
      }
    });
    return NextResponse.json(user);
  } catch (error) {
    console.log("[BANNERS_POST]", error);
    return new NextResponse("Internal error", {status: 500});
  }
}