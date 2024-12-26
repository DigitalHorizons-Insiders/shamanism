export interface ZodiacSign {
  name: string;
  date: string;
  symbol: string;
  element: string;
  traits: string[];
  description: string;
  lucideIcon: string;
  color: string;
  ringColor: string;
}

export const zodiacSigns: ZodiacSign[] = [
  {
    name: "Aries",
    date: "Aries (March 21 - April 19)",
    symbol: "Medicine of the Thunderbird",
    element: "Fire",
    traits: [
      "Confident",
      "Courageous",
      "Enthusiastic",
      "Impulsive",
      "Natural Leader",
    ],
    description:
      " This January, Aries, you are called to embody the soaring power of the Thunderbird. Your spirit is ready to take flight, but be mindful of your roots. The Thunderbird urges you to rise above the ordinary, yet stay grounded. It is a time for you to break free from old patterns, but not recklessly. Ask the winds of change to guide you, and trust your instincts as you explore new territories. The journey ahead is one of great heights emotionally.",
    lucideIcon: "Flame",
    color: "text-red-500",
    ringColor: "ring-red-300",
  },
  {
    name: "Taurus",
    date: "April 20 - May 20",
    symbol: "Medicine of the Bear",
    element: "Earth",
    traits: ["Patient", "Reliable", "Determined", "Practical", "Devoted"],
    description:
      " January brings the Bear’s medicine, guiding you into a time of deep reflection and introspection, Taurus. As the Bear hibernates through winter, so too are you invited to rest and reconnect with your inner wisdom. This is a time for you to recharge your energy, focus on self-care, and dream the dreams that will unfold in the coming months. Trust that what you need will come to you in silence.",
    lucideIcon: "Leaf",
    color: "text-orange-500",
    ringColor: "ring-orange-300",
  },
  {
    name: "Gemini",
    date: "May 21 - June 20",
    symbol: "Medicine of the Owl",
    element: "Air",
    traits: [
      "Adaptable",
      "Versatile",
      "Intellectual",
      "Communicative",
      "Witty",
    ],
    description:
      "Gemini, the Owl’s sharp vision is your ally this month, revealing truths hidden in the shadows. As you step into January, you are called to see beyond the surface, tapping into your intuitive abilities. The Owl's wisdom asks you to listen deeply to the whispers of your soul, uncovering patterns and connections that were once invisible. Pay attention to your dreams—they carry messages from the unseen world.",
    lucideIcon: "Wind",
    color: "text-blue-500",
    ringColor: "ring-blue-300",
  },
  {
    name: "Cancer",
    date: "June 21 - July 22",
    symbol: "Medicine of the Turtle",
    element: "Water",
    traits: [
      "Nurturing",
      "Protective",
      "Intuitive",
      "Emotional",
      "Sympathetic",
    ],
    description:
      " Cancer, January brings the slow, steady, and grounded energy of the Turtle. You may find that things move at a more deliberate pace this month, and that's okay. Like the Turtle, you are called to move through life with patience and wisdom. There is no rush. Use this time to build your foundation and strengthen your connection to the Earth. In the stillness, you will find your true direction.",
    lucideIcon: "Waves",
    color: "text-blue-600",
    ringColor: "ring-blue-500",
  },
  {
    name: "Leo",
    date: "July 23 - August 22",
    symbol: "Medicine of the Lion",
    element: "Fire",
    traits: ["Creative", "Passionate", "Generous", "Warm-hearted", "Cheerful"],
    description:
      " The Lion’s bold presence is calling you, Leo, to step fully into your power this January. This is a time for leadership, courage, and authority. The Lion asks you to honor your inner strength and stand tall in your truth. Embrace the spotlight, but do so with humility and grace. January is about mastering your inner kingdom and reclaiming your royal energy. Others will follow your lead.",
    lucideIcon: "Sun",
    color: "text-pink-400",
    ringColor: "ring-pink-500",
  },
  {
    name: "Virgo",
    date: "August 23 - September 22",
    symbol: "Medicine of the Wolf",
    element: "Earth",
    traits: ["Analytical", "Practical", "Diligent", "Modest", "Intelligent"],
    description:
      "Virgo, the Wolf’s energy guides you this month, urging you to seek your pack and build strong alliances. While you often work solo, January calls you to recognise the strength in collaboration. The Wolf teaches you that together, you are more than the sum of your parts. This is a time to unite with like-minded souls, share wisdom, and embark on collective journeys that serve the greater good.",
    lucideIcon: "Wheat",
    color: "text-orange-500",
    ringColor: "ring-orange-300",
  },
  {
    name: "Libra",
    date: "September 23 - October 22",
    symbol: "Medicine of the Eagle",
    element: "Air",
    traits: ["Diplomatic", "Gracious", "Fair-minded", "Social", "Idealistic"],
    description:
      "January brings the soaring heights of the Eagle, Libra. The Eagle’s keen eyesight helps you to rise above your current circumstances and see the bigger picture. This month, you are called to elevate your perspective and focus on the long-term vision for your life. Be open to inspiration from unexpected sources. The Eagle reminds you that sometimes, you must detach from the details to see the path clearly.",
    lucideIcon: "Scale",
    color: "text-blue-500",
    ringColor: "ring-blue-300",
  },
  {
    name: "Scorpio",
    date: "October 23 - November 21",
    symbol: "Medicine of the Serpent",
    element: "Water",
    traits: ["Passionate", "Resourceful", "Powerful", "Mysterious", "Intense"],
    description:
      "Scorpio, the Serpent’s energy invites you to shed old skin and step into a new phase of your journey. January brings an opportunity for immense healing and transformation. Just as the Serpent sloughs off its old layers, you are encouraged to release what no longer serves you. Trust that what’s being released is making space for new growth. Embrace the power of reinvention.",
    lucideIcon: "Moon",
    color: "text-blue-600",
    ringColor: "ring-blue-500",
  },
  {
    name: "Sagittarius",
    date: "November 22 - December 21",
    symbol: "Medicine of the Deer",
    element: "Fire",
    traits: [
      "Optimistic",
      "Adventurous",
      "Philosophical",
      "Straightforward",
      "Enthusiastic",
    ],
    description:
      " Sagittarius, the gentle and graceful energy of the Deer is your guide in January. The Deer invites you to approach challenges with softness and vulnerability. You are asked to find your path through gentleness, patience, and intuitive action. This is not a time to charge forward recklessly; rather, move forward with a sense of serenity and awareness. Trust that the universe will guide you step by step.",
    lucideIcon: "Target",
    color: "text-red-500",
    ringColor: "ring-red-300",
  },
  {
    name: "Capricorn",
    date: "December 22 - January 19",
    symbol: "Medicine of the Mountain",
    element: "Earth",
    traits: [
      "Responsible",
      "Disciplined",
      "Self-controlled",
      "Practical",
      "Patient",
    ],
    description:
      " Capricorn, you are standing at the base of a powerful mountain this month. The Mountain’s energy calls you to clib steadily and with determination. Every step you take builds your strength and brings you closer to your goals. January is about resilience and patience. Trust that every obstacle is an opportunity for growth. The mountain may seem tall, but with focus, you will reach the summit.",
    lucideIcon: "Mountain",
    color: "text-orange-500",
    ringColor: "ring-orange-300",
  },
  {
    name: "Aquarius",
    date: "January 20 - February 18",
    symbol: "Medicine of the Falcon",
    element: "Air",
    traits: [
      "Progressive",
      "Original",
      "Independent",
      "Humanitarian",
      "Intellectual",
    ],
    description:
      " The Falcon’s sharp sight and swift flight will carry you through January, Aquarius. You are being called to look ahead with precision and focus. As the Falcon hunts from above, you are invited to pursue your goals with clarity and confidence. Keep your eyes on the prize, but don’t forget to enjoy the freedom that comes with your pursuit. This month, you are a master of vision and action.",
    lucideIcon: "Waves",
    color: "text-blue-500",
    ringColor: "ring-blue-300",
  },
  {
    name: "Pisces",
    date: "February 19 - March 20",
    symbol: "Medicine of the Whale",
    element: "Water",
    traits: ["Intuitive", "Artistic", "Compassionate", "Gentle", "Musical"],
    description:
      " Pisces, the Whale’s deep, ancient wisdom is your guide for January. The Whale asks you to dive into the depths of your soul and connect with the currents of your intuition. Trust that the answers you seek lie within. This is a time to embrace your emotional flow and listen to your inner tides. The Whale brings messages from the depths, reminding you that there is great power in vulnerability and connection to the unseen.",
    lucideIcon: "Fish",
    color: "text-blue-600",
    ringColor: "ring-blue-500",
  },
];
