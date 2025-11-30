import { Button } from "@/components/ui/button"
import { useTranslation } from 'react-i18next';
import { useTheme } from "@/components/theme-provider"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useState } from "react";
import { Sun, Moon, Globe, Languages } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const Header = () => {
  const { theme, setTheme } = useTheme()
  const [isActive, setIsActive] = useState(theme === "light")
  const { i18n } = useTranslation();

  const handleEnglishSelection = () => {
    i18n.changeLanguage("en");
  };

  const themeChanger = (checked) => {
    setIsActive(checked)
    setTheme(checked ? "light" : "dark")
  }

  const currentLang = i18n.language;

  return (
    <div className="w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo/Brand Area */}
        <div className="flex items-center space-x-2">
          <Globe className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            GlobalApp
          </span>
        </div>

        {/* Desktop Controls - hidden on mobile */}
        <div className="hidden sm:flex items-center space-x-4">
          {/* Language Switcher */}
          <div className="flex items-center space-x-1 bg-muted/50 rounded-lg p-1">
            <Button
              variant={currentLang === "ar" ? "default" : "ghost"}
              size="sm"
              onClick={() => i18n.changeLanguage("ar")}
              className={`px-3 transition-all duration-200 ${
                currentLang === "ar" 
                  ? "shadow-sm" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              العربية
            </Button>
            <div className="h-4 w-px bg-border" />
            <Button
              variant={currentLang === "en" ? "default" : "ghost"}
              size="sm"
              onClick={handleEnglishSelection}
              className={`px-3 transition-all duration-200 ${
                currentLang === "en" 
                  ? "shadow-sm" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              EN
            </Button>
          </div>

          {/* Theme Toggle */}
          <div className="flex items-center space-x-2 bg-muted/50 rounded-lg px-3 py-2">
            <Sun className="h-4 w-4 text-muted-foreground" />
            <Switch
              id="themeSwitch"
              checked={isActive}
              onCheckedChange={themeChanger}
              className="data-[state=checked]:bg-primary"
            />
            <Moon className="h-4 w-4 text-muted-foreground" />
            <Label htmlFor="themeSwitch" className="text-sm font-medium min-w-[40px]">
              {isActive ? "Light" : "Dark"}
            </Label>
          </div>
        </div>

        {/* Mobile Controls - hidden on desktop */}
        <div className="flex sm:hidden items-center space-x-3">
          {/* Mobile Language Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-9 w-9 p-0">
                <Languages className="h-4 w-4" />
                <span className="sr-only">Switch language</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem 
                onClick={() => i18n.changeLanguage("ar")}
                className={currentLang === "ar" ? "bg-accent" : ""}
              >
                العربية
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={handleEnglishSelection}
                className={currentLang === "en" ? "bg-accent" : ""}
              >
                English
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mobile Theme Toggle */}
          <div className="flex items-center space-x-1">
            <Sun className="h-4 w-4 text-muted-foreground" />
            <Switch
              id="themeSwitch-mobile"
              checked={isActive}
              onCheckedChange={themeChanger}
              className="data-[state=checked]:bg-primary"
            />
            <Moon className="h-4 w-4 text-muted-foreground" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Header