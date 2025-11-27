import clientPromise from "@/app/lib/mongodb";
import bcrypt from "bcrypt";

export async function POST(req: Request) {
  const { email, password, date } = await req.json();

  const client = await clientPromise;
  const db = client.db("authDB");

  const existing = await db.collection("users").findOne({ email });
  if (existing) {
    return Response.json({ error: "USER_ALREADY_EXISTS" }, { status: 400 });
  }

  const hash = await bcrypt.hash(password, 10);

  await db.collection("users").insertOne({
    email,
    password: hash,
    createdAt: date,
  });

  return Response.json({ success: true });
}
