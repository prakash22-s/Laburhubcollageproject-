import { Home, Heart, Share2, MessageCircle } from "lucide-react";

export function BottomNavigation({ activeTab = "dashboard", onTabChange }) {
  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "favourite", label: "Favourite", icon: Heart },
    { id: "referrals", label: "Referrals", icon: Share2 },
    { id: "connect", label: "Connect", icon: MessageCircle },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-md items-center justify-around px-4 py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange && onTabChange(tab.id)}
              className="flex flex-col items-center gap-1 px-4 py-2"
            >
              <Icon 
                className={`h-6 w-6 ${isActive ? 'text-orange-500' : 'text-gray-400'}`}
              />
              <span className={`text-xs ${isActive ? 'font-semibold text-orange-500' : 'text-gray-500'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
