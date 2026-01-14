import { Heart, Star } from "lucide-react";
import { mockWorkers } from "@/app/data/mockData";

export function TopRatedWorkersSection({ onWorkerClick }) {
  const topWorkers = mockWorkers.slice(0, 4);

  return (
    <div className="px-4 pb-6">
      <h3 className="mb-4 text-lg font-bold text-gray-800">Top Rated Workers</h3>
      
      <div className="grid grid-cols-2 gap-3">
        {topWorkers.map((worker) => (
          <button
            key={worker.id}
            onClick={() => onWorkerClick && onWorkerClick(worker.id)}
            className="relative overflow-hidden rounded-2xl bg-white shadow-md transition-transform active:scale-95"
          >
            {/* Favorite button */}
            <button className="absolute right-2 top-2 z-10 rounded-full bg-white p-1.5 shadow-sm">
              <Heart className="h-4 w-4 text-gray-400" />
            </button>
            
            {/* Worker Avatar */}
            <div className="aspect-square w-full bg-gradient-to-br from-blue-400 to-blue-600 p-4">
              <div className="flex h-full items-center justify-center">
                <span className="text-5xl font-bold text-white">
                  {worker.name.charAt(0)}
                </span>
              </div>
            </div>
            
            {/* Worker Info */}
            <div className="p-3">
              <h4 className="mb-1 text-sm font-semibold text-gray-800">{worker.name}</h4>
              <p className="mb-2 text-xs text-gray-500">{worker.profession}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-semibold text-gray-700">{worker.rating}</span>
                </div>
                <span className="text-xs font-semibold text-blue-600">₹{worker.hourlyRate}/hr</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
