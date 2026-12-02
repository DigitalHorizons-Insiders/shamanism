"use client";

import { ScrollArea } from "@/components/ui/scroll-area";

const activities = [
  {
    id: 1,
    user: "John Doe",
    action: "subscribed to the magazine",
    time: "2 hours ago",
  },
  {
    id: 2,
    user: "Jane Smith",
    action: "published a new article",
    time: "4 hours ago",
  },
  {
    id: 3,
    user: "Admin",
    action: "updated the site settings",
    time: "5 hours ago",
  },
];

export function RecentActivity() {
  return (
    <ScrollArea className="h-[300px]">
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex justify-between items-center">
            <div>
              <p className="font-medium">{activity.user}</p>
              <p className="text-sm text-muted-foreground">{activity.action}</p>
            </div>
            <p className="text-sm text-muted-foreground">{activity.time}</p>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
