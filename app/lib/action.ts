"use server";

import { z } from "zod";
import clientPromise from "./mongodb";
import bcrypt from "bcrypt";

console.log(process.env.MONGO_URL);

const FormSchema = z.object({
  email: z
    .string()
    .nonempty({ message: "Email is required" })
    .refine((val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
      message: "Invalid email format",
    }),
  password: z
    .string()
    .nonempty({ message: "Password is required" })
    .min(8, { message: "Password must be at least 8 characters long." }),
});

const SignUp = FormSchema.omit({});

export async function signUp(formData: FormData) {
  const { email, password } = SignUp.parse({
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  });

  const date = new Date().toISOString().split("T")[0];

  const client = await clientPromise;
  const db = client.db("authDB");

  const existing = await db.collection("users").findOne({ email });
  if (existing) {
    throw new Error("USER_ALREADY_EXISTS");
  }

  const hash = await bcrypt.hash(password, 10);

  await db.collection("users").insertOne({
    email,
    password: hash,
    createdAt: date,
  });
}
