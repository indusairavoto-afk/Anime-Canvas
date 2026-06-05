import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Home, Search, Calendar, Users, Settings, ChevronRight, ChevronLeft } from "lucide-react";
import { useState } from "react";

const NAV_ITEMS = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Search, label: "Browse", href: "/browse" },
  { icon: Calendar, label: "Schedule", href: "/schedule" },
  { icon: Users, label: "Community", href: "/community" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export function Sidebar() {
  const [location] = useLocation();
  const [collapsed, setCollapsed] = useState(true);

  return (
    <motion.aside
      animate={{ width: collapsed ? 56 : 180 }}
      transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      className="fixed left-0 top-14 bottom-0 z-40 flex flex-col bg-zinc-950 border-r border-white/5 overflow-hidden"
      style={{ minWidth: collapsed ? 56 : 180 }}
    >
      <nav className="flex flex-col gap-1 p-2 flex-1">
        {NAV_ITEMS.map(({ icon: Icon, label, href }) => {
          const active = location === href || (href !== "/" && location.startsWith(href));
          return (
            <Link key={href} href={href}>
              <motion.div
                whileHover={{ backgroundColor: "rgba(255,255,255,0.06)" }}
                className={`relative flex items-center gap-3 px-3 py-2.5 cursor-pointer transition-colors ${active ? "bg-white/10" : ""}`}
                title={collapsed ? label : undefined}
              >
                {active && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute left-0 top-1 bottom-1 w-0.5 bg-white"
                  />
                )}
                <Icon className={`w-5 h-5 flex-shrink-0 ${active ? "text-white" : "text-white/40"}`} />
                <motion.span
                  animate={{ opacity: collapsed ? 0 : 1, width: collapsed ? 0 : "auto" }}
                  transition={{ duration: 0.2 }}
                  className={`text-sm font-mono uppercase tracking-widest whitespace-nowrap overflow-hidden ${active ? "text-white" : "text-white/50"}`}
                >
                  {label}
                </motion.span>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center justify-center h-10 border-t border-white/5 text-white/30 hover:text-white transition-colors"
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
    </motion.aside>
  );
}
