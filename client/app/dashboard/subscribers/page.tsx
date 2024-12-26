"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserTable } from "@/components/dashboard/SubscriberTable";

export default function SubscribersPage() {
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Subscribers</h1>
        <Button>Add Subscribers</Button>
      </div>

      <div className="flex items-center space-x-2">
        <Input
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm"
        />
        <Input
          type="date"
          value={startDate}
          placeholder="Start Date"
          className="max-w-sm"
          onChange={(e) => setStartDate(e.target.value)}
        />
        <Input
          type="date"
          value={endDate}
          placeholder="End Date"
          className="max-w-sm"
          onChange={(e) => setEndDate(e.target.value)}
        />
      </div>

      <UserTable search={search} startDate={startDate} endDate={endDate} />
    </div>
  );
}
