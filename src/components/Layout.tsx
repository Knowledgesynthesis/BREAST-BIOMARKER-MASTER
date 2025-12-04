import { Outlet, Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import {
  Menu, X, Home, Settings as SettingsIcon,
  Microscope, CheckCircle2, AlertTriangle, Hexagon,
  Octagon, FlaskConical, Gem, Ruler, Dna,
  ShieldAlert, FileText, ClipboardCheck
} from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Normal', path: '/normal', icon: Microscope },
    { name: 'Benign', path: '/benign', icon: CheckCircle2 },
    { name: 'Atypical', path: '/atypical', icon: AlertTriangle },
    { name: 'In Situ', path: '/insitu', icon: Hexagon },
    { name: 'Invasive', path: '/invasive', icon: Octagon },
    { name: 'Biomarkers', path: '/biomarkers', icon: FlaskConical },
    { name: 'Calcifications', path: '/calcifications', icon: Gem },
    { name: 'Margins', path: '/margins', icon: Ruler },
    { name: 'IHC', path: '/ihc', icon: Dna },
    { name: 'Pitfalls', path: '/pitfalls', icon: ShieldAlert },
    { name: 'Cases', path: '/cases', icon: FileText },
    { name: 'Assessment', path: '/assessment', icon: ClipboardCheck },
    { name: 'Settings', path: '/settings', icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center px-4">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
            <Link to="/" className="flex items-center gap-2">
              <Microscope className="h-6 w-6" />
              <span className="font-bold text-lg hidden sm:inline-block">
                Breast & Biomarker Master
              </span>
              <span className="font-bold text-lg sm:hidden">BBM</span>
            </Link>
          </div>
          <nav className="hidden md:flex ml-auto gap-4 sm:gap-6">
            <Link
              to="/assessment"
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                location.pathname === '/assessment' ? "text-primary" : "text-muted-foreground"
              )}
            >
              Assessment
            </Link>
            <Link
              to="/settings"
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                location.pathname === '/settings' ? "text-primary" : "text-muted-foreground"
              )}
            >
              Settings
            </Link>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b bg-background">
          <nav className="container px-4 py-4 grid grid-cols-2 gap-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    location.pathname === item.path
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  <Icon size={16} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="container px-4 py-6 md:py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t py-6 md:py-8">
        <div className="container px-4 text-center text-sm text-muted-foreground">
          <p className="font-semibold mb-2">EDUCATIONAL USE ONLY</p>
          <p>
            This app is for educational purposes only. Not for diagnosis, clinical use, or treatment decisions.
          </p>
        </div>
      </footer>
    </div>
  );
}
