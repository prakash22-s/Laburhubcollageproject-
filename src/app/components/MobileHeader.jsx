import { MapPin, Bell, ChevronDown } from "lucide-react";

export function MobileHeader() {
  return (
    <div className="bg-white px-4 py-3">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">Downtown Mumbai - Maharashtra</span>
          <ChevronDown className="h-4 w-4 text-gray-600" />
        </div>
        <button className="relative rounded-full bg-gray-100 p-2">
          <Bell className="h-5 w-5 text-gray-700" />
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500"></span>
        </button>
      </div>
    </div>
  );
}
