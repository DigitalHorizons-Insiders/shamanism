import { FC } from "react";
import { useSubscribers } from "@/app/hooks/useSubscribers";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface UserTableProps {
  search: string;
  startDate: string;
  endDate: string;
}

export const UserTable: FC<UserTableProps> = ({
  search,
  startDate,
  endDate,
}) => {
  const { subscribers, totalSubscribers, loading, error } = useSubscribers();

  const filteredSubscribers = subscribers.filter((subscriber) => {
    const matchesSearch = subscriber.email
      .toLowerCase()
      .includes(search.toLowerCase());

    const isWithinDateRange =
      (!startDate ||
        new Date(subscriber.subscribedAt) >= new Date(startDate)) &&
      (!endDate || new Date(subscriber.subscribedAt) <= new Date(endDate));

    return matchesSearch && isWithinDateRange;
  });

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p className="text-red-500">Error: {error}</p>;
  }

  return (
    <div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Email</TableHead>
            <TableHead>Subscribed At</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredSubscribers.length > 0 ? (
            filteredSubscribers.map((subscriber) => (
              <TableRow key={subscriber._id}>
                <TableCell>{subscriber.email}</TableCell>
                <TableCell>
                  {new Date(subscriber.subscribedAt).toLocaleDateString(
                    "en-US",
                    {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    }
                  )}
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={2} className="text-center">
                No subscribers found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};
