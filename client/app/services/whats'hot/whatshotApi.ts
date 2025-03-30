// api.ts
import { HotItem } from './types';

/**
 * Fetches hot items for specified months and year
 * @param session - The user session containing authentication token
 * @param months - Array of months to fetch data for
 * @param year - The year to fetch data for
 * @returns Promise that resolves to an array of HotItems
 */
export const fetchHotItems = async (
  session: any,
  months: string[],
  year: string
): Promise<HotItem[]> => {
  try {
    // Create an array to hold all items from different months
    let allItems: HotItem[] = [];

    // Fetch data for each month in sequence
    for (const month of months) {
      const response = await fetch(
        `${process.env.BACKEND_BASE_URL}/posts?month=${month}&year=${year}`,
        {
          headers: {
            Authorization: `Bearer ${session?.user?.token || ""}`,
          },
        }
      );

      if (!response.ok) {
        console.warn(`Failed to fetch items for ${month}`);
        continue; // Skip to the next month if this one fails
      }

      const data = await response.json();
      // Add items from this month to our collection
      allItems = [...allItems, ...data];
    }

    return allItems;
  } catch (err) {
    throw new Error(err instanceof Error ? err.message : "An error occurred");
  }
};