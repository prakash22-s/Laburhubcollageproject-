import { Card } from "@/app/components/ui/card";

export function CategoryCard({ icon: Icon, title, count, onClick }) {
  return (
    <Card
      className="cursor-pointer p-6 text-center transition-all hover:shadow-lg hover:border-blue-500"
      onClick={onClick}
    >
      <div className="mb-3 flex justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
          <Icon className="h-8 w-8 text-blue-600" />
        </div>
      </div>
      <h3 className="mb-1 font-semibold">{title}</h3>
      <p className="text-sm text-gray-500">{count} workers available</p>
    </Card>
  );
}
