import clientPromise from "@/app/lib/mongodb";
import bcrypt from "bcrypt";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  const client = await clientPromise;
  const db = client.db("authDB");

  const user = await db.collection("users").findOne({ email });
  if (!user) {
    return Response.json({ error: "INVALID_EMAIL_OR_PASSWORD" }, { status: 400 });
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    return Response.json({ error: "INVALID_EMAIL_OR_PASSWORD" }, { status: 400 });
  }

  return Response.json({ success: true });
}
