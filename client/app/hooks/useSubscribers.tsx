import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import axios from "axios";

interface Subscriber {
  _id: string;
  email: string;
  subscribedAt: string;
  type: string;
}

export interface SubscribersResponse {
  subscribers: Subscriber[];
  count: number;
  pages: number;
  currentPage: number;
}

export const useSubscribers = (
  search: string,
  startDate: string,
  endDate: string,
  pageNumber: number,
  pageSize: number,
  sortOrder: string,
  type: string
) => {
  const { data: session } = useSession();
  const [subscribers, setSubscribers] = useState<SubscribersResponse>({
    subscribers: [],
    count: 0,
    pages: 0,
    currentPage: 0,
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSubscribers = async () => {
      setLoading(true);
      try {
        const response = await axios.post(
          `${process.env.BACKEND_BASE_URL}/subscribers/filter_subscribers`,
          {
            searchQuery: search,
            type,
            filter: {
              startDate,
              endDate,
            },
            pageNumber,
            pageSize,
            sort: {
              subscribedAt: sortOrder,
            },
          },
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session?.user?.token || ""}`,
            },
          }
        );
        setSubscribers(response.data);
        setLoading(false);
      } catch (err) {
        setError((err as Error).message);
        setLoading(false);
      }
    };

    fetchSubscribers();
  }, [
    search,
    startDate,
    endDate,
    pageNumber,
    pageSize,
    sortOrder,
    session,
    type,
  ]);

  return { subscribers, loading, error };
};
