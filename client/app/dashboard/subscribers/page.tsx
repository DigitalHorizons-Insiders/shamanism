"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserTable } from "@/components/dashboard/SubscriberTable";
import { useSubscribers } from "@/app/hooks/useSubscribers";
import { useDebounce } from "@/app/hooks/useDebounce";

export default function SubscribersPage() {
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const pageSize = 10;
  const [sortOrder, setSortOrder] = useState("desc");
  const [type, setType] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  const { subscribers } = useSubscribers(
    debouncedSearch,
    startDate,
    endDate,
    pageNumber,
    pageSize,
    sortOrder,
    type
  );

  const handlePageChange = (newPageNumber: number) => {
    setPageNumber(newPageNumber);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <Button>Add Subscribers</Button>
      </div>

      <div className="flex">
        <UserTable
          subscribers={subscribers}
          pageNumber={pageNumber}
          onPageChange={handlePageChange}
        />

        <div className="w-1/2 bg-gray-100 rounded-lg pt-8">
          <div className="w-full h-screen px-4 space-y-4">
            <select
              value={type}
              className="w-full py-2 px-2"
              onChange={(e) => setType(e.target.value)}
            >
              <option value="" selected>
                All
              </option>
              <option value="shamanism">Shamanism</option>
              <option value="yogamagazine">Yoga Magazine</option>
            </select>

            <Input
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="!text-xl placeholder:text-xl !py-6"
            />
            <Input
              type="date"
              value={startDate}
              placeholder="Start Date"
              onChange={(e) => setStartDate(e.target.value)}
            />
            <Input
              type="date"
              value={endDate}
              placeholder="End Date"
              onChange={(e) => setEndDate(e.target.value)}
            />
            <select
              className="w-full py-2 px-2"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="desc">Latest Subscribers</option>
              <option value="asc">Oldest Subscribers</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
