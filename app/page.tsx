import {
  Users,
  UserPlus,
  Shield,
  Settings,
  Home,
} from "lucide-react";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Sidebar */}
      <aside className="w-64 bg-white border-r">

        <div className="p-6">
          <h1 className="text-2xl font-bold text-blue-600">
            Admin Portal
          </h1>
        </div>

        <nav className="px-4">

          <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-100 cursor-pointer">
            <Home size={20} />
            Dashboard
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-100 cursor-pointer">
            <Users size={20} />
            Benutzer
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-100 cursor-pointer">
            <Shield size={20} />
            Rollen
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-100 cursor-pointer">
            <Settings size={20} />
            Einstellungen
          </div>

        </nav>

      </aside>

      {/* Content */}
      <main className="flex-1 p-8">

        <h2 className="text-3xl font-bold mb-8">
          Dashboard
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

          <div className="bg-white rounded-xl shadow-sm border p-6">
            <Users size={35} className="text-blue-600" />
            <h3 className="mt-4 text-xl font-semibold">
              Benutzer
            </h3>
            <p className="text-3xl font-bold mt-2">
              12
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border p-6">
            <Shield size={35} className="text-green-600" />
            <h3 className="mt-4 text-xl font-semibold">
              Administratoren
            </h3>
            <p className="text-3xl font-bold mt-2">
              2
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border p-6">
            <UserPlus size={35} className="text-purple-600" />
            <h3 className="mt-4 text-xl font-semibold">
              Neue Benutzer
            </h3>
            <p className="text-3xl font-bold mt-2">
              4
            </p>
          </div>

        </div>

        <div className="bg-white rounded-xl border shadow-sm p-6">

          <h3 className="text-xl font-semibold mb-4">
            Letzte Benutzer
          </h3>

          <table className="w-full">

            <thead>
              <tr className="border-b">
                <th className="text-left p-3">Name</th>
                <th className="text-left p-3">Rolle</th>
                <th className="text-left p-3">Status</th>
              </tr>
            </thead>

            <tbody>

              <tr className="border-b">
                <td className="p-3">Max Mustermann</td>
                <td className="p-3">Admin</td>
                <td className="p-3 text-green-600">Aktiv</td>
              </tr>

              <tr className="border-b">
                <td className="p-3">Anna Schmidt</td>
                <td className="p-3">Mitarbeiter</td>
                <td className="p-3 text-green-600">Aktiv</td>
              </tr>

            </tbody>

          </table>

        </div>

      </main>

    </div>
  );
}