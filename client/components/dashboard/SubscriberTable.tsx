import { SubscribersResponse } from "@/app/hooks/useSubscribers";
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "../ui/button";
import { ArrowLeftCircle, ArrowRightCircle } from "lucide-react";

interface UserTableProps {
  subscribers: SubscribersResponse;
  pageNumber: number;
  onPageChange: (page: number) => void;
}

export const UserTable: React.FC<UserTableProps> = ({
  subscribers,
  pageNumber,
  onPageChange,
}) => {
  const totalPages = subscribers.pages;

  return (
    <div className="w-full pt-8 pr-8">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Email</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Subscribed At</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {subscribers.subscribers.map((subscriber) => (
            <TableRow key={subscriber._id}>
              <TableCell>{subscriber.email}</TableCell>
              <TableCell>{subscriber.type}</TableCell>
              <TableCell>
                {new Date(subscriber.subscribedAt).toLocaleDateString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="flex justify-start mt-8">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onPageChange(pageNumber - 1)}
          disabled={pageNumber === 1}
          className="h-10 w-10 rounded-full hover:bg-gray-100 transition-colors duration-200"
        >
          <ArrowLeftCircle className="h-6 w-6 text-gray-600 hover:text-gray-800" />
          <span className="sr-only">Previous page</span>
        </Button>

        <div className="mx-2 flex items-center space-x-2">
          <span className="font-medium text-gray-700 text-lg">
            {pageNumber}
          </span>
          <span className="text-gray-400 text-lg">/</span>
          <span className="text-gray-500 text-lg">{totalPages}</span>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => onPageChange(pageNumber + 1)}
          disabled={pageNumber === totalPages}
          className="h-10 w-10 rounded-full hover:bg-gray-100 transition-colors duration-200"
        >
          <ArrowRightCircle className="h-6 w-6 text-gray-600 hover:text-gray-800" />
          <span className="sr-only">Next page</span>
        </Button>
      </div>
    </div>
  );
};
