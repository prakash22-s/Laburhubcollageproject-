import { BrowserRouter as Router, Routes, Route, Navigate, useParams, useNavigate } from "react-router-dom";
import { Header } from "./components/Header";
import { SearchBar } from "./components/SearchBar";
import { CategoryCard } from "./components/CategoryCard";
import { WorkerCard } from "./components/WorkerCard";
import { WorkerProfile } from "./components/WorkerProfile";
import { FilterPanel } from "./components/FilterPanel";
import { AdminDashboard } from "./components/AdminDashboard";
import { mockWorkers, mockReviews } from "./data/mockData";
import { Zap, Wrench, Hammer, PaintBucket, HardHat, Users } from "lucide-react";
import { Button } from "./components/ui/button";

// --- Home Component ---
const Home = () => {
  const navigate = useNavigate();
  const categories = [
    { icon: Zap, title: "Electricians", count: 45 },
    { icon: Wrench, title: "Plumbers", count: 38 },
    { icon: Hammer, title: "Carpenters", count: 32 },
    { icon: PaintBucket, title: "Painters", count: 28 },
    { icon: HardHat, title: "Masons", count: 25 },
    { icon: Users, title: "Daily Helpers", count: 52 },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <SearchBar />
      <section className="container mx-auto px-4 py-12">
        <h2 className="mb-8 text-3xl font-bold text-center">Browse by Category</h2>
        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <CategoryCard
              key={category.title}
              icon={category.icon}
              title={category.title}
              count={category.count}
              onClick={() => navigate("/search")}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

// --- Search Component ---
const SearchPage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <SearchBar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Available Workers</h2>
          <Button variant="outline" onClick={() => navigate("/")}>Back Home</Button>
        </div>
        <div className="grid gap-6 lg:grid-cols-4">
          <FilterPanel />
          <div className="lg:col-span-3 grid gap-6 md:grid-cols-2">
            {mockWorkers.map((worker) => (
              <WorkerCard key={worker.id} worker={worker} onViewProfile={(id) => navigate(`/profile/${id}`)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Profile Component ---
const ProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const worker = mockWorkers.find((w) => w.id === id);
  if (!worker) return <Navigate to="/" />;
  return (
    <div>
      <Header />
      <WorkerProfile worker={worker} reviews={mockReviews} onBack={() => navigate("/search")} />
    </div>
  );
};

// --- Main App ---
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/profile/:id" element={<ProfilePage />} />
        {/* Admin Dashboard Protected Path */}
        <Route path="/admin" element={
          <div className="min-h-screen bg-gray-50">
            <Header userType="admin" />
            <div className="container mx-auto px-4 py-8">
              <AdminDashboard />
            </div>
          </div>
        } />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;