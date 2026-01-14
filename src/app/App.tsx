import { useState } from "react";
import { Header } from "@/app/components/Header";
import { SearchBar } from "@/app/components/SearchBar";
import { CategoryCard } from "@/app/components/CategoryCard";
import { WorkerCard } from "@/app/components/WorkerCard";
import { WorkerProfile } from "@/app/components/WorkerProfile";
import { FilterPanel } from "@/app/components/FilterPanel";
import { AdminDashboard } from "@/app/components/AdminDashboard";
import { mockWorkers, mockReviews } from "@/app/data/mockData";
import {
  Zap,
  Wrench,
  Hammer,
  PaintBucket,
  HardHat,
  Users,
  Shield,
  Clock,
  ThumbsUp,
} from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card } from "@/app/components/ui/card";

type View = "home" | "search" | "profile" | "admin";

function App() {
  const [currentView, setCurrentView] = useState<View>("home");
  const [selectedWorkerId, setSelectedWorkerId] = useState<string | null>(null);

  const categories = [
    { icon: Zap, title: "Electricians", count: 45 },
    { icon: Wrench, title: "Plumbers", count: 38 },
    { icon: Hammer, title: "Carpenters", count: 32 },
    { icon: PaintBucket, title: "Painters", count: 28 },
    { icon: HardHat, title: "Masons", count: 25 },
    { icon: Users, title: "Daily Helpers", count: 52 },
  ];

  const handleViewProfile = (workerId: string) => {
    setSelectedWorkerId(workerId);
    setCurrentView("profile");
  };

  const handleBackToSearch = () => {
    setCurrentView("search");
    setSelectedWorkerId(null);
  };

  const selectedWorker = mockWorkers.find((w) => w.id === selectedWorkerId);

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

  if (currentView === "profile" && selectedWorker) {
    return (
      <div>
        <Header />
        <WorkerProfile
          worker={selectedWorker}
          reviews={mockReviews}
          onBack={handleBackToSearch}
        />
      </div>
    );
  }

  if (currentView === "search") {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <SearchBar />
        <div className="container mx-auto px-4 py-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Available Workers Near You</h2>
              <p className="text-gray-600">{mockWorkers.length} workers found</p>
            </div>
            <Button variant="outline" onClick={() => setCurrentView("home")}>
              Back to Home
            </Button>
          </div>

          <div className="grid gap-6 lg:grid-cols-4">
            <div className="lg:col-span-1">
              <FilterPanel />
            </div>
            <div className="lg:col-span-3">
              <div className="grid gap-6 md:grid-cols-2">
                {mockWorkers.map((worker) => (
                  <WorkerCard
                    key={worker.id}
                    worker={worker}
                    onViewProfile={handleViewProfile}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <SearchBar />

      {/* Categories */}
      <section className="container mx-auto px-4 py-12">
        <div className="mb-8 text-center">
          <h2 className="mb-2 text-3xl font-bold">Browse by Category</h2>
          <p className="text-gray-600">Find the right professional for your needs</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <CategoryCard
              key={category.title}
              icon={category.icon}
              title={category.title}
              count={category.count}
              onClick={() => setCurrentView("search")}
            />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-2 text-3xl font-bold">How LabourHub Works</h2>
            <p className="text-gray-600">Simple, Fast & Reliable</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="p-8 text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                  <span className="text-2xl font-bold text-blue-600">1</span>
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Search Workers</h3>
              <p className="text-gray-600">
                Browse through verified professionals in your area based on your service needs
              </p>
            </Card>
            <Card className="p-8 text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                  <span className="text-2xl font-bold text-blue-600">2</span>
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Check Profiles</h3>
              <p className="text-gray-600">
                View detailed profiles, ratings, reviews, and pricing before making a decision
              </p>
            </Card>
            <Card className="p-8 text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                  <span className="text-2xl font-bold text-blue-600">3</span>
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Connect & Hire</h3>
              <p className="text-gray-600">
                Contact workers directly via phone or WhatsApp and get your work done
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Workers */}
      <section className="container mx-auto px-4 py-16">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="mb-2 text-3xl font-bold">Top Rated Workers</h2>
            <p className="text-gray-600">Highly recommended professionals in your area</p>
          </div>
          <Button onClick={() => setCurrentView("search")}>View All Workers</Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mockWorkers.slice(0, 3).map((worker) => (
            <WorkerCard
              key={worker.id}
              worker={worker}
              onViewProfile={handleViewProfile}
            />
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-blue-600 py-16 text-white">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-2 text-3xl font-bold">Why Choose LabourHub?</h2>
            <p className="text-blue-100">Your trusted platform for local services</p>
          </div>
          <div className="grid gap-8 md:grid-cols-4">
            <div className="text-center">
              <Shield className="mx-auto mb-4 h-12 w-12" />
              <h3 className="mb-2 font-semibold">Verified Workers</h3>
              <p className="text-sm text-blue-100">
                All workers are verified with background checks
              </p>
            </div>
            <div className="text-center">
              <Clock className="mx-auto mb-4 h-12 w-12" />
              <h3 className="mb-2 font-semibold">Fast Response</h3>
              <p className="text-sm text-blue-100">
                Connect instantly and get quick responses
              </p>
            </div>
            <div className="text-center">
              <ThumbsUp className="mx-auto mb-4 h-12 w-12" />
              <h3 className="mb-2 font-semibold">Transparent Pricing</h3>
              <p className="text-sm text-blue-100">
                Know the rates upfront with no hidden charges
              </p>
            </div>
            <div className="text-center">
              <Users className="mx-auto mb-4 h-12 w-12" />
              <h3 className="mb-2 font-semibold">Local Community</h3>
              <p className="text-sm text-blue-100">
                Support local workers and build trust
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-blue-50 to-blue-100 p-12 text-center">
          <h2 className="mb-4 text-3xl font-bold">Ready to Find Your Worker?</h2>
          <p className="mb-6 text-gray-600">
            Join thousands of satisfied customers who found reliable help through LabourHub
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700"
              onClick={() => setCurrentView("search")}
            >
              Find Workers Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => setCurrentView("admin")}
            >
              Admin Dashboard
            </Button>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-gray-50 py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <div className="mb-4 flex items-center justify-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
              <span className="text-xl font-bold text-white">LH</span>
            </div>
            <span className="text-xl font-bold text-blue-600">LabourHub</span>
          </div>
          <p className="text-sm">
            © 2026 LabourHub. Empowering the unorganized labour community with digital opportunities.
          </p>
          <p className="mt-2 text-xs">
            Connecting customers with trusted local workers • Making hiring fast, transparent, and safe
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
