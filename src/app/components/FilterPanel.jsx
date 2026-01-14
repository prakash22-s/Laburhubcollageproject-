import { Card } from "@/app/components/ui/card";
import { Label } from "@/app/components/ui/label";
import { Checkbox } from "@/app/components/ui/checkbox";
import { Slider } from "@/app/components/ui/slider";
import { Button } from "@/app/components/ui/button";

export function FilterPanel() {
  return (
    <Card className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="font-semibold">Filters</h3>
        <Button variant="ghost" size="sm">Clear All</Button>
      </div>

      <div className="space-y-6">
        {/* Availability */}
        <div>
          <Label className="mb-3 block font-semibold">Availability</Label>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox id="available" defaultChecked />
              <label htmlFor="available" className="text-sm">
                Available Now
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="today" />
              <label htmlFor="today" className="text-sm">
                Available Today
              </label>
            </div>
          </div>
        </div>

        {/* Rating */}
        <div>
          <Label className="mb-3 block font-semibold">Minimum Rating</Label>
          <div className="space-y-2">
            {[5, 4, 3].map((rating) => (
              <div key={rating} className="flex items-center space-x-2">
                <Checkbox id={`rating-${rating}`} />
                <label htmlFor={`rating-${rating}`} className="text-sm">
                  {rating}+ Stars
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div>
          <Label className="mb-3 block font-semibold">Experience (years)</Label>
          <Slider defaultValue={[0]} max={20} step={1} className="mb-2" />
          <p className="text-sm text-gray-500">0 - 20 years</p>
        </div>

        {/* Price Range */}
        <div>
          <Label className="mb-3 block font-semibold">Hourly Rate (₹)</Label>
          <Slider defaultValue={[200, 1000]} max={2000} step={50} className="mb-2" />
          <p className="text-sm text-gray-500">₹200 - ₹1000</p>
        </div>

        {/* Distance */}
        <div>
          <Label className="mb-3 block font-semibold">Distance</Label>
          <div className="space-y-2">
            {["Within 2 km", "Within 5 km", "Within 10 km"].map((distance) => (
              <div key={distance} className="flex items-center space-x-2">
                <Checkbox id={distance} />
                <label htmlFor={distance} className="text-sm">
                  {distance}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Verified */}
        <div>
          <div className="flex items-center space-x-2">
            <Checkbox id="verified" />
            <label htmlFor="verified" className="text-sm font-medium">
              Verified Workers Only
            </label>
          </div>
        </div>
      </div>
    </Card>
  );
}
