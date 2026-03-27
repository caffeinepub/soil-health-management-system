import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  AlertTriangle,
  BarChart2,
  Bell,
  ChevronDown,
  Database,
  Github,
  LayoutDashboard,
  Leaf,
  Linkedin,
  MapIcon,
  Sprout,
  Twitter,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

type Page =
  | "dashboard"
  | "fields"
  | "soildata"
  | "cropplan"
  | "analytics"
  | "alerts";

interface LayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  onNavigate: (page: Page) => void;
  activeAlerts: number;
}

const navItems: { id: Page; label: string; icon: React.ReactNode }[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: <LayoutDashboard className="w-4 h-4" />,
  },
  { id: "fields", label: "Fields", icon: <MapIcon className="w-4 h-4" /> },
  {
    id: "soildata",
    label: "Soil Data",
    icon: <Database className="w-4 h-4" />,
  },
  { id: "cropplan", label: "Crop Plan", icon: <Sprout className="w-4 h-4" /> },
  {
    id: "analytics",
    label: "Analytics",
    icon: <BarChart2 className="w-4 h-4" />,
  },
  {
    id: "alerts",
    label: "Alerts",
    icon: <AlertTriangle className="w-4 h-4" />,
  },
];

export default function Layout({
  children,
  currentPage,
  onNavigate,
  activeAlerts,
}: LayoutProps) {
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-50 bg-header border-b border-border shadow-xs">
        <div className="max-w-screen-xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Leaf className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-sm text-foreground hidden sm:block">
              Soil Health Management System
            </span>
            <span className="font-semibold text-sm text-foreground sm:hidden">
              SHMS
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                type="button"
                key={item.id}
                data-ocid={`nav.${item.id}.link`}
                onClick={() => onNavigate(item.id)}
                className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  currentPage === item.id
                    ? "text-primary bg-primary/10"
                    : "text-foreground/70 hover:text-foreground hover:bg-accent"
                }`}
              >
                {item.icon}
                {item.label}
                {item.id === "alerts" && activeAlerts > 0 && (
                  <Badge className="ml-0.5 h-4 min-w-4 px-1 text-[10px] bg-destructive text-destructive-foreground">
                    {activeAlerts}
                  </Badge>
                )}
                {currentPage === item.id && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-full"
                    initial={false}
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              data-ocid="header.alerts.button"
              onClick={() => onNavigate("alerts")}
              className="relative p-1.5 rounded-md hover:bg-accent transition-colors"
            >
              <Bell className="w-4 h-4 text-foreground/70" />
              {activeAlerts > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-destructive" />
              )}
            </button>
            <button
              type="button"
              data-ocid="header.user.dropdown"
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-accent transition-colors"
            >
              <Avatar className="w-7 h-7">
                <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">
                  SC
                </AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium hidden sm:block">
                Dr. Sarah Chen
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-foreground/50" />
            </button>
          </div>
        </div>

        <div className="md:hidden border-t border-border overflow-x-auto">
          <div className="flex px-4 py-1 gap-0.5">
            {navItems.map((item) => (
              <button
                type="button"
                key={item.id}
                data-ocid={`nav.mobile.${item.id}.link`}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                  currentPage === item.id
                    ? "text-primary bg-primary/10"
                    : "text-foreground/60 hover:text-foreground hover:bg-accent"
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-screen-xl mx-auto w-full px-4 sm:px-6 py-6">
        {children}
      </main>

      <footer className="bg-footer text-footer-foreground">
        <div className="max-w-screen-xl mx-auto px-6 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Leaf className="w-4 h-4 opacity-60" />
              <span className="text-sm font-medium">
                Soil Health Management System
              </span>
            </div>
            <div className="flex items-center gap-6 text-xs opacity-60">
              <span className="cursor-default">About</span>
              <span className="cursor-default">Support</span>
              <span className="cursor-default">Docs</span>
              <span className="cursor-default">Terms</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="opacity-60">
                <Github className="w-4 h-4" />
              </span>
              <span className="opacity-60">
                <Twitter className="w-4 h-4" />
              </span>
              <span className="opacity-60">
                <Linkedin className="w-4 h-4" />
              </span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs opacity-50">
            <span>
              © {new Date().getFullYear()} Soil Health Management System. All
              rights reserved.
            </span>
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-100 transition-opacity"
            >
              Built with ❤️ using caffeine.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
