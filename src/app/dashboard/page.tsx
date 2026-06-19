// import { auth } from "@/auth";
// import { redirect } from "next/navigation";

// export default async function DashboardPage() {
//   const session = await auth();

//   if (!session) {
//     redirect("/login");
//   }



  

//   console.log("Session Data:", session);
//   console.log("Session Data:", auth ,  auth() );
//   return (
//     <div>
//       <h1>Dashboard</h1>

//       <p>{session.user.email}</p>
//       <p>{session.user.role}</p>
//     </div>
//   );
// }


import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    return redirect("/login");
  }

  if (session.user.role === "parent") {
    return redirect("/dashboard/parent");
  }

  return redirect("/dashboard/tutor");
}