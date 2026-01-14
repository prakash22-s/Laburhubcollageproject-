import { Star, MapPin, Phone, MessageCircle, Briefcase } from "lucide-react";
import { Badge } from "@/app/components/ui/badge";

export function MobileWorkerCard({ worker, onViewProfile }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-md">
      <div className="flex gap-4 p-4">
        {/* Worker Avatar */}
        <div className="relative flex-shrink-0">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 text-2xl font-bold text-white">
            {worker.name.charAt(0)}
          </div>
          {worker.availability === "available" && (
            <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full border-2 border-white bg-green-500"></div>
          )}
        </div>

        {/* Worker Info */}
        <div className="flex-1">
          <div className="mb-1 flex items-center gap-2">
            <h3 className="font-semibold text-gray-800">{worker.name}</h3>
            {worker.verified && (
              <Badge className="bg-blue-100 text-xs text-blue-700">Verified</Badge>
            )}
          </div>
          
          <p className="mb-2 text-sm text-gray-600">{worker.profession}</p>
          
          <div className="mb-2 flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-semibold text-gray-700">{worker.rating}</span>
            <span className="text-xs text-gray-500">({worker.reviewCount})</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Briefcase className="h-3 w-3" />
            <span>{worker.experience} yrs</span>
            <span>•</span>
            <MapPin className="h-3 w-3" />
            <span>{worker.distance} km</span>
          </div>
        </div>

        {/* Price */}
        <div className="flex flex-col items-end justify-between">
          <span className="font-bold text-blue-600">₹{worker.hourlyRate}</span>
          <span className="text-xs text-gray-500">/hour</span>
        </div>
      </div>

      {/* Skills */}
      <div className="border-t border-gray-100 px-4 py-3">
        <div className="mb-3 flex flex-wrap gap-2">
          {worker.skills.slice(0, 3).map((skill, index) => (
            <span key={index} className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700">
              {skill}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => onViewProfile(worker.id)}
            className="flex-1 rounded-xl bg-gray-100 py-2.5 text-sm font-semibold text-gray-700 transition-colors active:bg-gray-200"
          >
            View Profile
          </button>
          <button className="rounded-xl bg-green-500 px-4 py-2.5 text-white transition-colors active:bg-green-600">
            <Phone className="h-4 w-4" />
          </button>
          <button className="rounded-xl bg-blue-500 px-4 py-2.5 text-white transition-colors active:bg-blue-600">
            <MessageCircle className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
