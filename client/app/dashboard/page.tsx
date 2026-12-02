"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RecentActivity } from "@/components/dashboard/RecentActivity";

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 md:px-8 xl:px-12 py-6 xl:py-10">
      <h1 className="text-2xl sm:text-3xl xl:text-4xl font-bold mb-6 xl:mb-10">Dashboard</h1>
      
      <div className="grid gap-4 sm:gap-6 md:gap-8 xl:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Total Subscribers", value: "0" },
          { title: "Active Readers", value: "1,203" },
          { title: "Published Issues", value: "24" },
          { title: "Total Articles", value: "145" }
        ].map((item) => (
          <Card key={item.title} className="xl:p-2">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {item.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl md:text-2xl xl:text-3xl font-bold">
                {item.value}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 xl:mt-10 grid gap-4 sm:gap-6 md:gap-8 xl:gap-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-1 md:col-span-2 lg:col-span-4 xl:p-2">
          <CardHeader>
            <CardTitle className="xl:text-xl">Overview</CardTitle>
          </CardHeader>
          <CardContent>{/* <Overview /> Not using for now */}</CardContent>
        </Card>
        <Card className="col-span-1 md:col-span-2 lg:col-span-3 xl:p-2">
          <CardHeader>
            <CardTitle className="xl:text-xl">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <RecentActivity />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}