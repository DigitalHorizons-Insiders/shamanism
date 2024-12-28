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
  const [pageSize, setPageSize] = useState(10);
  const [sortOrder, setSortOrder] = useState("desc");

  const debouncedSearch = useDebounce(search, 500);

  const { subscribers, loading, error } = useSubscribers(
    debouncedSearch,
    startDate,
    endDate,
    pageNumber,
    pageSize,
    sortOrder
  );

  const handlePageChange = (newPageNumber:number) => {
    setPageNumber(newPageNumber);
  };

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
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="max-w-sm"
        >
            <option value="desc">Latest Subscribers</option>
            <option value="asc">Oldest Subscribers</option>
        </select>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>Error: {error}</p>
      ) : (
        <UserTable
          subscribers={subscribers}
          pageNumber={pageNumber}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}
