import { SubscribersResponse } from "@/app/hooks/useSubscribers";
import { sub } from "date-fns";
import React from "react";

interface UserTableProps {
  subscribers: SubscribersResponse;
  pageNumber: number;
  onPageChange: (page: number) => void;
}

export const UserTable: React.FC<UserTableProps> = ({ subscribers, pageNumber,onPageChange }) => {
  const totalPages = subscribers.pages;
  return (
    <div>
      <table className="min-w-full bg-white">
        <thead>
          <tr>
            <th className="py-2 text-left">Email</th>
            <th className="py-2 text-left">Subscribed At</th>
          </tr>
        </thead>
        <tbody>
          {subscribers.subscribers.map((subscriber) => (
            <tr key={subscriber._id}>
              <td className="py-2">{subscriber.email}</td>
              <td className="py-2">{new Date(subscriber.subscribedAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex justify-between items-center mt-4">
        <button
          onClick={() => onPageChange(pageNumber - 1)}
          disabled={pageNumber === 1}
          className="px-4 py-2 bg-gray-300 rounded"
        >
          Previous
        </button>
        <span>
          Page {pageNumber} of {totalPages}
        </span>
        <button
          onClick={() => onPageChange(pageNumber + 1)}
          disabled={pageNumber === totalPages}
          className="px-4 py-2 bg-gray-300 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
};
