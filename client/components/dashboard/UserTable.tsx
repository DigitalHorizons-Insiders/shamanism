import { FC } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface User {
  id: number;
  name: string;
  email: string;
  status: string;
  joinDate: string;
}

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
  const users: User[] = [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      status: "Active",
      joinDate: "2024-01-15",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      status: "Active",
      joinDate: "2024-02-01",
    },
    {
      id: 3,
      name: "Alice Johnson",
      email: "alice@example.com",
      status: "Inactive",
      joinDate: "2023-10-10",
    },
    {
      id: 4,
      name: "Bob Brown",
      email: "bob@example.com",
      status: "Active",
      joinDate: "2023-11-05",
    },
  ];

  const filteredUsers = users.filter((user) => {
    // Filter By Name
    const matchesSearch = user.name
      .toLowerCase()
      .includes(search.toLowerCase());

    // Filter by Date
    const isWithinDateRange =
      (!startDate || new Date(user.joinDate) >= new Date(startDate)) &&
      (!endDate || new Date(user.joinDate) <= new Date(endDate));

    return matchesSearch && isWithinDateRange;
  });

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Join Date</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <TableRow key={user.id}>
              <TableCell>{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.status}</TableCell>
              <TableCell>{user.joinDate}</TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={4} className="text-center">
              No users found
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};
