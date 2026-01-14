import { Star, MapPin, Phone, MessageCircle, Briefcase, Award, Clock, ArrowLeft, CheckCircle } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { Worker } from "./WorkerCard";

interface Review {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  service: string;
}

interface WorkerProfileProps {
  worker: Worker;
  reviews: Review[];
  onBack: () => void;
}

export function WorkerProfile({ worker, reviews, onBack }: WorkerProfileProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="border-b bg-white px-4 py-4">
        <div className="container mx-auto">
          <Button variant="ghost" onClick={onBack} className="mb-2">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Search
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - Worker Info */}
          <div className="lg:col-span-1">
            <Card className="sticky top-20 p-6">
              <div className="mb-6 text-center">
                <div className="mx-auto mb-4 flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-4xl font-bold text-white">
                  {worker.name.charAt(0)}
                </div>
                <h2 className="mb-1 text-2xl font-bold">{worker.name}</h2>
                <p className="mb-2 text-gray-600">{worker.profession}</p>
                <div className="mb-4 flex items-center justify-center gap-2">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="text-xl font-bold">{worker.rating}</span>
                  <span className="text-gray-500">({worker.reviewCount} reviews)</span>
                </div>
                {worker.verified && (
                  <Badge className="bg-green-600">
                    <CheckCircle className="mr-1 h-3 w-3" />
                    Verified Professional
                  </Badge>
                )}
              </div>

              <div className="mb-6 space-y-3 border-t pt-6">
                <div className="flex items-center gap-3 text-gray-700">
                  <Briefcase className="h-5 w-5 text-blue-600" />
                  <span>{worker.experience} years of experience</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  <span>{worker.location}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Clock className="h-5 w-5 text-blue-600" />
                  <span>Available Now</span>
                </div>
              </div>

              <div className="mb-6 rounded-lg bg-blue-50 p-4">
                <p className="mb-1 text-sm text-gray-600">Hourly Rate</p>
                <p className="text-3xl font-bold text-blue-600">₹{worker.hourlyRate}</p>
                <p className="text-xs text-gray-500">+ taxes and materials</p>
              </div>

              <div className="space-y-2">
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  <Phone className="mr-2 h-4 w-4" />
                  Call Now
                </Button>
                <Button className="w-full" variant="outline">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  WhatsApp
                </Button>
              </div>
            </Card>
          </div>

          {/* Right Column - Details */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="about" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="about">About</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
                <TabsTrigger value="work">Work History</TabsTrigger>
              </TabsList>

              <TabsContent value="about" className="space-y-6">
                <Card className="p-6">
                  <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold">
                    <Briefcase className="h-5 w-5 text-blue-600" />
                    Professional Summary
                  </h3>
                  <p className="text-gray-700">
                    Experienced {worker.profession.toLowerCase()} with {worker.experience}+ years
                    of hands-on experience in residential and commercial projects. Committed to
                    delivering high-quality work with attention to detail and customer
                    satisfaction.
                  </p>
                </Card>

                <Card className="p-6">
                  <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold">
                    <Award className="h-5 w-5 text-blue-600" />
                    Skills & Specializations
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {worker.skills.map((skill, index) => (
                      <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-700">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="mb-4 text-xl font-semibold">Certifications</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="mt-0.5 h-5 w-5 text-green-600" />
                      <span>Government ID Verified</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="mt-0.5 h-5 w-5 text-green-600" />
                      <span>Background Check Completed</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="mt-0.5 h-5 w-5 text-green-600" />
                      <span>Professional Training Certificate</span>
                    </li>
                  </ul>
                </Card>
              </TabsContent>

              <TabsContent value="reviews" className="space-y-4">
                {reviews.map((review) => (
                  <Card key={review.id} className="p-6">
                    <div className="mb-3 flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold">{review.customerName}</h4>
                        <p className="text-sm text-gray-500">{review.service}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{review.rating}</span>
                      </div>
                    </div>
                    <p className="mb-2 text-gray-700">{review.comment}</p>
                    <p className="text-xs text-gray-500">{review.date}</p>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="work" className="space-y-4">
                <Card className="p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold">Total Jobs Completed</h4>
                      <p className="text-3xl font-bold text-blue-600">127</p>
                    </div>
                    <Award className="h-12 w-12 text-blue-600" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 border-t pt-4">
                    <div>
                      <p className="text-sm text-gray-600">On-time Completion</p>
                      <p className="text-xl font-bold">98%</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Repeat Customers</p>
                      <p className="text-xl font-bold">76%</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="mb-4 font-semibold">Recent Projects</h3>
                  <div className="space-y-4">
                    <div className="border-l-4 border-blue-600 pl-4">
                      <h4 className="font-medium">Electrical Wiring Installation</h4>
                      <p className="text-sm text-gray-600">Residential Project • Completed Jan 2026</p>
                      <p className="mt-1 text-sm">
                        Complete rewiring of 3BHK apartment including main distribution board
                        installation.
                      </p>
                    </div>
                    <div className="border-l-4 border-blue-600 pl-4">
                      <h4 className="font-medium">Commercial Lighting Setup</h4>
                      <p className="text-sm text-gray-600">Commercial Project • Completed Dec 2025</p>
                      <p className="mt-1 text-sm">
                        LED lighting installation for retail shop with energy-efficient solutions.
                      </p>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
