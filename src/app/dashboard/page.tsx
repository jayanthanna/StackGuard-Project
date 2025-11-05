import { logout } from "@/app/actions/logout";
export default function DashboardPage() {
  return (
    <div className="rounded-2xl border bg-white p-10 shadow-sm">
      <h1 className="text-2xl font-semibold">Dashboard Page</h1>
      <p className="mt-2 text-sm text-neutral-600">
        You can only see this after entering a valid configuration key.
      </p>

      <div className="mt-6">
        <form action={logout}>
          <button className="rounded-lg border px-4 py-2 text-sm">
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}
