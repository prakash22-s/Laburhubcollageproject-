import { useState } from "react";
import { MobileHeader } from "@/app/components/MobileHeader";
import { SearchInput } from "@/app/components/SearchInput";
import { PromoBanner } from "@/app/components/PromoBanner";
import { ServiceCategoryGrid } from "@/app/components/ServiceCategoryGrid";
import { TopRatedWorkersSection } from "@/app/components/TopRatedWorkersSection";
import { BottomNavigation } from "@/app/components/BottomNavigation";
import { MobileWorkerCard } from "@/app/components/MobileWorkerCard";
import { WorkerProfile } from "@/app/components/WorkerProfile";
import { AdminDashboard } from "@/app/components/AdminDashboard";
import { Header } from "@/app/components/Header";
import { mockWorkers, mockReviews } from "@/app/data/mockData";
import { Button } from "@/app/components/ui/button";
import { ArrowLeft } from "lucide-react";

function App() {
  const [currentView, setCurrentView] = useState("home");
  const [selectedWorkerId, setSelectedWorkerId] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");

  const handleViewProfile = (workerId) => {
    setSelectedWorkerId(workerId);
    setCurrentView("profile");
  };

  const handleBackToHome = () => {
    setCurrentView("home");
    setSelectedWorkerId(null);
  };

  const handleCategoryClick = () => {
    setCurrentView("search");
  };

  const selectedWorker = mockWorkers.find((w) => w.id === selectedWorkerId);

  // Admin View
  if (currentView === "admin") {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header userType="admin" />
        <div className="container mx-auto px-4 py-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
              <p className="text-gray-600">Manage workers, bookings, and platform analytics</p>
            </div>
            <Button variant="outline" onClick={() => setCurrentView("home")}>
              View Customer Portal
            </Button>
          </div>
          <AdminDashboard />
        </div>
      </div>
    );
  }

  // Worker Profile View
  if (currentView === "profile" && selectedWorker) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="sticky top-0 z-50 border-b bg-white px-4 py-4">
          <Button variant="ghost" onClick={handleBackToHome} className="mb-2">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </div>
        <WorkerProfile
          worker={selectedWorker}
          reviews={mockReviews}
          onBack={handleBackToHome}
        />
      </div>
    );
  }

  // Search/Browse View
  if (currentView === "search") {
    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <div className="sticky top-0 z-40 bg-white">
          <MobileHeader />
          <div className="border-b px-4 pb-3">
            <Button 
              variant="ghost" 
              onClick={handleBackToHome}
              className="mb-2 -ml-2"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
            <h2 className="text-xl font-bold text-gray-800">Browse Workers</h2>
            <p className="text-sm text-gray-600">{mockWorkers.length} workers available</p>
          </div>
          <SearchInput />
        </div>

        <div className="space-y-4 px-4 pt-4">
          {mockWorkers.map((worker) => (
            <MobileWorkerCard
              key={worker.id}
              worker={worker}
              onViewProfile={handleViewProfile}
            />
          ))}
        </div>

        <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    );
  }

  // Home View (Mobile-First Design)
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <MobileHeader />
      <SearchInput />
      <PromoBanner />
      <ServiceCategoryGrid onCategoryClick={handleCategoryClick} />
      <TopRatedWorkersSection onWorkerClick={handleViewProfile} />

      {/* Quick Access Admin Button */}
      <div className="px-4 pb-6">
        <button
          onClick={() => setCurrentView("admin")}
          className="w-full rounded-xl border-2 border-dashed border-gray-300 bg-white py-4 text-sm font-semibold text-gray-600 transition-colors hover:border-blue-400 hover:text-blue-600"
        >
          Access Admin Dashboard
        </button>
      </div>

      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default App;
