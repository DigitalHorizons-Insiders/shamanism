export interface ZodiacSign {
  name: string;
  date: string;
  symbol: string;
  element: string;
  traits: string[];
  description: string;
  color: string;
  ringColor: string;
}

interface APIResponse {
  success: boolean;
  data: ZodiacSignAPI[];
}

interface ZodiacSignAPI {
  _id: string;
  name: string;
  date: string;
  symbol: string;
  element: string;
  traits: string[];
  description: string;
  __v: number;
}

interface ColorScheme {
  color: string;
  ringColor: string;
}

export interface ZodiacSign extends Omit<ZodiacSignAPI, "traits" | "__v"> {
  traits: string[];
  color: string;
  ringColor: string;
}

const getColorsBySign = (signName: string): ColorScheme => {
  const colorMap: Record<string, ColorScheme> = {
    Aries: { color: "text-red-500", ringColor: "ring-red-300" },
    Taurus: { color: "text-orange-500", ringColor: "ring-orange-300" },
    Gemini: { color: "text-blue-500", ringColor: "ring-blue-300" },
    Cancer: { color: "text-blue-600", ringColor: "ring-blue-500" },
    Leo: { color: "text-pink-400", ringColor: "ring-pink-500" },
    Virgo: { color: "text-orange-500", ringColor: "ring-orange-300" },
    Libra: { color: "text-blue-500", ringColor: "ring-blue-300" },
    Scorpio: { color: "text-blue-600", ringColor: "ring-blue-500" },
    Sagittarius: { color: "text-red-500", ringColor: "ring-red-300" },
    Capricorn: { color: "text-orange-500", ringColor: "ring-orange-300" },
    Aquarius: { color: "text-blue-500", ringColor: "ring-blue-300" },
    Pisces: { color: "text-blue-600", ringColor: "ring-blue-500" },
  };

  return (
    colorMap[signName] || { color: "text-gray-500", ringColor: "ring-gray-300" }
  );
};

export const fetchZodiacSigns = async (): Promise<ZodiacSign[]> => {
  try {
    const response = await fetch(
      `${process.env.BACKEND_BASE_URL}/astrology/zodiac-signs`
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const { data }: APIResponse = await response.json();

    const transformedData: ZodiacSign[] = data.map((sign) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { __v, ...rest } = sign;
      return {
        ...rest,
        traits: Array.isArray(sign.traits[0]) ? sign.traits[0] : sign.traits,
        ...getColorsBySign(sign.name),
      };
    });

    return transformedData;
  } catch (error) {
    throw new Error(
      `Error fetching zodiac signs: ${
        error instanceof Error ? error.message : "Unknown error"
      }`
    );
  }
};
