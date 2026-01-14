import { Star, MapPin, Phone, MessageCircle, Clock, Briefcase } from "lucide-react";
import { Card } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Badge } from "@/app/components/ui/badge";

export interface Worker {
  id: string;
  name: string;
  profession: string;
  rating: number;
  reviewCount: number;
  experience: number;
  hourlyRate: number;
  location: string;
  distance: number;
  avatar?: string;
  verified: boolean;
  availability: "available" | "busy" | "offline";
  skills: string[];
}

interface WorkerCardProps {
  worker: Worker;
  onViewProfile: (workerId: string) => void;
}

export function WorkerCard({ worker, onViewProfile }: WorkerCardProps) {
  const availabilityColor = {
    available: "bg-green-500",
    busy: "bg-yellow-500",
    offline: "bg-gray-500",
  };

  const availabilityText = {
    available: "Available Now",
    busy: "Busy",
    offline: "Offline",
  };

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      <div className="p-6">
        <div className="mb-4 flex items-start justify-between">
          <div className="flex gap-4">
            <div className="relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-xl font-bold text-white">
                {worker.name.charAt(0)}
              </div>
              <div
                className={`absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-white ${
                  availabilityColor[worker.availability]
                }`}
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">{worker.name}</h3>
                {worker.verified && (
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                    Verified
                  </Badge>
                )}
              </div>
              <p className="text-sm text-gray-600">{worker.profession}</p>
              <div className="mt-1 flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{worker.rating}</span>
                <span className="text-sm text-gray-500">
                  ({worker.reviewCount} reviews)
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-4 space-y-2">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Briefcase className="h-4 w-4" />
            <span>{worker.experience} years experience</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="h-4 w-4" />
            <span>
              {worker.location} • {worker.distance} km away
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Clock className="h-4 w-4" />
            <span className={availabilityColor[worker.availability].replace("bg-", "text-")}>
              {availabilityText[worker.availability]}
            </span>
          </div>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          {worker.skills.slice(0, 3).map((skill, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {skill}
            </Badge>
          ))}
        </div>

        <div className="mb-4 flex items-center justify-between border-t pt-4">
          <div>
            <p className="text-sm text-gray-500">Starting from</p>
            <p className="text-xl font-bold text-blue-600">₹{worker.hourlyRate}/hr</p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={() => onViewProfile(worker.id)}
            variant="outline"
            className="flex-1"
          >
            View Profile
          </Button>
          <Button variant="default" className="bg-green-600 hover:bg-green-700">
            <Phone className="h-4 w-4" />
          </Button>
          <Button variant="default" className="bg-blue-600 hover:bg-blue-700">
            <MessageCircle className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
