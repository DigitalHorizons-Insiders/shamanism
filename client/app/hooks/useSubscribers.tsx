import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

interface Subscriber {
  _id: string;
  email: string;
  subscribedAt: string;
}

export const useSubscribers = () => {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const {data: session} = useSession();

  useEffect(() => {
    const fetchSubscribers = async () => {
      try {
        const response = await fetch(
          `${process.env.BACKEND_BASE_URL}/subscribers/get_subscribers`,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session?.user?.token || ""}`,
            },
          }
        );
        if (!response.ok) {
          throw new Error("Failed to fetch subscribers");
        }
        const data = await response.json();
        setSubscribers(data);
        setLoading(false);
      } catch (err) {
        setError((err as Error).message);
        setLoading(false);
      }
    };

    fetchSubscribers();
  }, []);

  const totalSubscribers = () => subscribers.length;

  return { subscribers, totalSubscribers, loading, error };
};
