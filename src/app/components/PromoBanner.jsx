import { Hammer, Wrench, Zap, PaintBucket } from "lucide-react";

export function PromoBanner() {
  return (
    <div className="px-4 pb-4">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-pink-500 via-red-500 to-red-600 p-6 text-white">
        <div className="relative z-10">
          <h2 className="mb-1 text-2xl font-bold">LABOURHUB:</h2>
          <h2 className="mb-4 text-2xl font-bold">Your Local Services Hub!</h2>
          
          <div className="flex gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
              <Hammer className="h-7 w-7 text-white" />
            </div>
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
              <Wrench className="h-7 w-7 text-white" />
            </div>
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
              <Zap className="h-7 w-7 text-white" />
            </div>
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
              <PaintBucket className="h-7 w-7 text-white" />
            </div>
          </div>
        </div>
        
        {/* Decorative circles */}
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10"></div>
        <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-white/10"></div>
      </div>
      
      {/* Pagination dots */}
      <div className="mt-3 flex justify-center gap-2">
        <div className="h-2 w-2 rounded-full bg-red-500"></div>
        <div className="h-2 w-2 rounded-full bg-gray-300"></div>
        <div className="h-2 w-2 rounded-full bg-gray-300"></div>
        <div className="h-2 w-2 rounded-full bg-gray-300"></div>
      </div>
    </div>
  );
}
