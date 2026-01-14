import { Search, MapPin } from "lucide-react";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";

interface SearchBarProps {
  onSearch?: (query: string, location: string) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  return (
    <div className="w-full bg-gradient-to-r from-blue-600 to-blue-700 py-12">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-2 text-center text-3xl font-bold text-white">
            Find Skilled Workers Near You
          </h2>
          <p className="mb-6 text-center text-blue-100">
            Connect with trusted electricians, plumbers, carpenters, and more
          </p>
          
          <div className="flex flex-col gap-3 rounded-lg bg-white p-4 shadow-lg md:flex-row">
            <div className="flex flex-1 items-center gap-2 rounded-md border px-3">
              <Search className="h-5 w-5 text-gray-400" />
              <Input
                placeholder="Search for service (e.g., Electrician, Plumber)"
                className="border-0 focus-visible:ring-0"
              />
            </div>
            <div className="flex flex-1 items-center gap-2 rounded-md border px-3">
              <MapPin className="h-5 w-5 text-gray-400" />
              <Input
                placeholder="Enter your location"
                className="border-0 focus-visible:ring-0"
              />
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              Search
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
