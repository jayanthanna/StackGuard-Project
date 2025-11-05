// Optional: redirect root to /auth
import { redirect } from "next/navigation";
export default function Home() {
  redirect("/auth");
}
