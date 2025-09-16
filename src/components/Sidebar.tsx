import { Link, useLocation } from "react-router-dom";
import { Home, Settings } from "lucide-react";

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", icon: Home, path: "/" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  return (
    <div className="h-screen w-64 bg-gradient-to-b from-blue-600 to-purple-700 text-white shadow-xl flex flex-col">
      <div className="p-6 text-2xl font-bold border-b border-white/20">
        🚀 MyApp
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item, idx) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={idx}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                isActive
                  ? "bg-white/20 shadow-lg"
                  : "hover:bg-white/10 hover:translate-x-1"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 text-xs text-center text-white/60 border-t border-white/20">
        © 2025 MyApp
      </div>
    </div>
  );
};

export default Sidebar;
