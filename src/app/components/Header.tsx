import { MapPin, Menu, UserCircle } from "lucide-react";
import { Button } from "@/app/components/ui/button";

interface HeaderProps {
  onMenuClick?: () => void;
  userType?: "customer" | "admin";
}

export function Header({ onMenuClick, userType = "customer" }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-4">
          {onMenuClick && (
            <Button variant="ghost" size="icon" onClick={onMenuClick} className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          )}
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
              <span className="text-xl font-bold text-white">LH</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-blue-600">LabourHub</h1>
              <p className="text-xs text-gray-500">Find Trusted Workers</p>
            </div>
          </div>
        </div>

        {userType === "customer" && (
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 md:flex">
              <MapPin className="h-4 w-4 text-gray-500" />
              <span className="text-sm">Mumbai, Maharashtra</span>
            </div>
            <Button variant="ghost" size="icon">
              <UserCircle className="h-6 w-6" />
            </Button>
          </div>
        )}

        {userType === "admin" && (
          <div className="flex items-center gap-2">
            <UserCircle className="h-6 w-6 text-gray-600" />
            <span className="text-sm font-medium">Admin Panel</span>
          </div>
        )}
      </div>
    </header>
  );
}
