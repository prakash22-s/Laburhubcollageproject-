import { Users, Briefcase, Star, TrendingUp, CheckCircle, AlertCircle } from "lucide-react";
import { Card } from "@/app/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/app/components/ui/table";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  trendUp?: boolean;
}

function StatsCard({ title, value, icon, trend, trendUp }: StatsCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-600">{title}</p>
          <h3 className="mt-2 text-3xl font-bold">{value}</h3>
          {trend && (
            <p className={`mt-2 text-sm ${trendUp ? "text-green-600" : "text-red-600"}`}>
              {trend}
            </p>
          )}
        </div>
        <div className="rounded-lg bg-blue-100 p-3">{icon}</div>
      </div>
    </Card>
  );
}

export function AdminDashboard() {
  const pendingWorkers = [
    { id: "1", name: "Rajesh Kumar", profession: "Electrician", phone: "+91 98765 43210", date: "2026-01-13" },
    { id: "2", name: "Amit Sharma", profession: "Plumber", phone: "+91 98765 43211", date: "2026-01-12" },
    { id: "3", name: "Sunil Yadav", profession: "Carpenter", phone: "+91 98765 43212", date: "2026-01-12" },
  ];

  const recentBookings = [
    { id: "1", customer: "Priya Singh", worker: "Ramesh Electrician", service: "Wiring", status: "completed", amount: "₹800" },
    { id: "2", customer: "Arjun Mehta", worker: "Vijay Plumber", service: "Pipe Repair", status: "ongoing", amount: "₹500" },
    { id: "3", customer: "Sneha Patel", worker: "Mohan Carpenter", service: "Furniture", status: "pending", amount: "₹1200" },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Workers"
          value="342"
          icon={<Users className="h-6 w-6 text-blue-600" />}
          trend="+12% this month"
          trendUp
        />
        <StatsCard
          title="Active Bookings"
          value="89"
          icon={<Briefcase className="h-6 w-6 text-blue-600" />}
          trend="+8% this week"
          trendUp
        />
        <StatsCard
          title="Average Rating"
          value="4.6"
          icon={<Star className="h-6 w-6 text-blue-600" />}
          trend="↑ 0.2 from last month"
          trendUp
        />
        <StatsCard
          title="Revenue"
          value="₹2.4L"
          icon={<TrendingUp className="h-6 w-6 text-blue-600" />}
          trend="+15% this month"
          trendUp
        />
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="pending" className="w-full">
        <TabsList>
          <TabsTrigger value="pending">Pending Verifications</TabsTrigger>
          <TabsTrigger value="bookings">Recent Bookings</TabsTrigger>
          <TabsTrigger value="workers">All Workers</TabsTrigger>
        </TabsList>

        <TabsContent value="pending">
          <Card>
            <div className="p-6">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                <AlertCircle className="h-5 w-5 text-orange-600" />
                Workers Pending Verification
              </h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Profession</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Applied Date</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingWorkers.map((worker) => (
                    <TableRow key={worker.id}>
                      <TableCell className="font-medium">{worker.name}</TableCell>
                      <TableCell>{worker.profession}</TableCell>
                      <TableCell>{worker.phone}</TableCell>
                      <TableCell>{worker.date}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            Approve
                          </Button>
                          <Button size="sm" variant="outline">
                            Review
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="bookings">
          <Card>
            <div className="p-6">
              <h3 className="mb-4 text-lg font-semibold">Recent Booking Activity</h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Worker</TableHead>
                    <TableHead>Service</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentBookings.map((booking) => (
                    <TableRow key={booking.id}>
                      <TableCell className="font-medium">{booking.customer}</TableCell>
                      <TableCell>{booking.worker}</TableCell>
                      <TableCell>{booking.service}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            booking.status === "completed"
                              ? "default"
                              : booking.status === "ongoing"
                              ? "secondary"
                              : "outline"
                          }
                        >
                          {booking.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-semibold">{booking.amount}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="workers">
          <Card>
            <div className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold">Registered Workers</h3>
                <Button>Add New Worker</Button>
              </div>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {["Electricians", "Plumbers", "Carpenters", "Painters", "Masons", "Helpers"].map(
                  (category) => (
                    <Card key={category} className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">{category}</p>
                          <p className="text-2xl font-bold">
                            {Math.floor(Math.random() * 50) + 20}
                          </p>
                        </div>
                        <CheckCircle className="h-8 w-8 text-green-600" />
                      </div>
                    </Card>
                  )
                )}
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
