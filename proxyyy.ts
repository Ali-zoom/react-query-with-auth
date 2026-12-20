// // proxy.ts
// import { NextResponse, NextRequest } from "next/server";
// import { jwtVerify } from "jose";

// export async function proxy(req: NextRequest) {
//   console.log("hi from proxy file");
//   const token = req.cookies.get("access_token")?.value;
//   console.log("access token is ", token);
//   if (!token) return NextResponse.redirect(new URL("/login", req.url));

//   try {
//     const { payload } = await jwtVerify(
//       token,
//       new TextEncoder().encode(process.env.JWT_SECRET),
//     );
//     if (req.nextUrl.pathname.startsWith("/admin") && payload.role !== "ADMIN") {
//       return NextResponse.redirect(new URL("/", req.url));
//     }
//   } catch {
//     return NextResponse.redirect(new URL("/login", req.url));
//   }
//   return NextResponse.next();
// }

// export const config = { matcher: ["/admin/:path*", "/account/:path*"] };
