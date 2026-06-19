import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

import bcrypt from "bcryptjs";

import { connectDB } from "@/lib/db";
import { User } from "@/models/User";

import { cookies } from "next/headers"


import jwt from "jsonwebtoken";



export const {
    handlers,
    signIn,
    signOut,
    auth,
} = NextAuth({
    session: {
        strategy: "jwt",
         maxAge: 60 * 60, // 60 seconds = 1 minute
    },

    pages: {
        signIn: "/login",
    },

    providers: [
        Credentials({
            name: "credentials",

            credentials: {
                email: {},
                password: {},
            },

            async authorize(credentials) {
                if (
                    !credentials?.email ||
                    !credentials?.password
                ) {
                    return null;
                }

                await connectDB();

                const user = await User.findOne({
                    email: credentials.email,
                });

                console.log("User Found:", user);

                if (!user) {

                    console.log("User not found");

                    return null;
                }

                const isPasswordValid =
                    await bcrypt.compare(
                        credentials.password as string,
                        user.password
                    );

                if (!isPasswordValid) {
                    return null;
                }

                // console.log("Authentication successful for user:", user.email);


                const cookieStore = await cookies();

                const refreshToken = jwt.sign(
                    {
                        userId: user._id.toString(),
                        email: user.email,
                    },
                    process.env.AUTH_REFRESH_SECRET!,
                    {
                        expiresIn: "7d",
                    }
                );

                if(!cookieStore.get("authjs.refresh-token"))   {


                    cookieStore.set("authjs.refresh-token", refreshToken, {
                        httpOnly: true,
                        secure: true,
                        sameSite: "lax",
                        maxAge: 60 * 60 * 24 * 7, // 7 days
                        path: "/",
                    })

                }

                return {
                    id: user._id.toString(),
                    email: user.email,
                    role: user.role,
                };
            },
        }),
    ],

    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.role = user.role;
            }

            return token;
        },

        async session({
            session,
            token,
        }) {
            if (session.user) {
                session.user.id =
                    token.id as string;

                session.user.role =
                    token.role as string;
            }

            return session;
        },
    },

    secret: process.env.AUTH_SECRET,
});


