import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Language, languageNames } from '@/i18n/translations';
import { Search, BookOpen, LogOut, User, Moon, Sun, Languages } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const { user, profile, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/courses?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 w-full glass-effect shadow-3d-md">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 font-bold text-2xl">
              <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-secondary shadow-3d-sm">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Shiksa
              </span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-sm font-medium hover:text-primary transition-all hover:scale-105">
                {t.home}
              </Link>
              <Link to="/courses" className="text-sm font-medium hover:text-primary transition-all hover:scale-105">
                {t.courses}
              </Link>
              <Link to="/categories" className="text-sm font-medium hover:text-primary transition-all hover:scale-105">
                {t.categories}
              </Link>
              <Link to="/about" className="text-sm font-medium hover:text-primary transition-all hover:scale-105">
                {t.aboutUs}
              </Link>
              {user && (
                <Link to="/my-learning" className="text-sm font-medium hover:text-primary transition-all hover:scale-105">
                  {t.myLearning}
                </Link>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <form onSubmit={handleSearch} className="hidden md:flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder={t.searchCourses}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 w-64 shadow-3d-sm border-0 bg-white/80 dark:bg-card/80"
                />
              </div>
            </form>

            <Select value={language} onValueChange={(value) => setLanguage(value as Language)}>
              <SelectTrigger className="w-[140px] button-3d border-0 shadow-3d-sm">
                <Languages className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(languageNames).map(([code, name]) => (
                  <SelectItem key={code} value={code}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="button-3d hover:bg-primary/10"
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              {theme === 'light' ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
            </Button>

            {user ? (
              <div className="flex items-center gap-3">
                <Link to="/profile">
                  <Button variant="ghost" size="sm" className="gap-2 button-3d hover:bg-primary/10">
                    <User className="h-4 w-4" />
                    <span className="hidden md:inline">{profile?.username || t.profile}</span>
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" onClick={handleSignOut} className="gap-2 button-3d hover:bg-destructive/10">
                  <LogOut className="h-4 w-4" />
                  <span className="hidden md:inline">{t.logout}</span>
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login">
                  <Button variant="ghost" size="sm" className="button-3d">{t.login}</Button>
                </Link>
                <Link to="/signup">
                  <Button size="sm" className="button-3d shadow-3d-sm bg-gradient-to-r from-primary to-secondary border-0">
                    {t.signUp}
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
