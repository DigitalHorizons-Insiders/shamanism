import { Retreat } from "@/app/retreats/types/Retreat";

export const getRetreats = async (
  year: string | number,
  month: string
): Promise<{
  retreats: Retreat[];
  error: string | null;
}> => {
  try {
    const response = await fetch(
      `${process.env.BACKEND_BASE_URL}/retreats/byMonthandYear?year=${year}&month=${month}`
    );

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    const { success, data } = await response.json();

    if (success) {
      return { retreats: data, error: null };
    } else {
      return { retreats: [], error: "Failed to fetch retreats data." };
    }
  } catch (err: any) {
    return {
      retreats: [],
      error: err.message || "Failed to fetch retreats.",
    };
  }
};
