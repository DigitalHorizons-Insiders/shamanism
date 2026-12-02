export interface Section {
  title: string;
  author: string;
  content: string;
  image: string;
  available: string;
  price: string;
}

export interface HotItem {
  id: number;
  month: string;
  year: string;
  title: string;
  description: string;
  body: string;
  sections: Section[];
  coverImage: string;
}



export const whatshotItems: HotItem[] = [
  {
    id: 1,
    month: "JANUARY",
    year: "2025",
    title:
      "Exploring Shamanic Traditions: A Guide to Essential Tools and Resources",
    description:
      "A comprehensive guide to shamanic tools, books, and resources for practitioners at all levels.",
    body: "For those interested in exploring shamanism, a variety of books and tools are available to deepen understanding and practice. Below is a curated selection of products to help you on your shamanic journey.",
    coverImage: "/images/hot/whatshot_first_image.jpg",
    sections: [
      {
        title: "The Way of the Shaman",
        author: "by Michael Harner",
        content: `Considered a foundational text in modern shamanic studies, Harner's book introduces core shamanism principles and provides practical exercises for beginners.  His anthropological insights offer a bridge between indigenous practices and contemporary spiritual seekers.`,
        available: `Available from all major books stores and online retailers. Available on <a href="https://www.amazon.co.uk/Way-Shaman-Michael-Harner/dp/0062503731" class="text-blue-600 underline hover:text-blue-800">amazon.co.uk</a>`,
        price: "Price: £12.99 (Paperback)",
        image:
          "https://m.media-amazon.com/images/I/51LfYqU4JIL._SY445_SX342_.jpg",
      },
      {
        title: "Shamanism: Archaic Techniques of Ecstasy",
        author: "by Mircea Eliade",
        content: `This comprehensive study delves into shamanic traditions across various cultures, exploring rituals, symbols, and the role of shamans in society. Eliade's scholarly approach makes it a valuable resource for those seeking an in-depth understanding of shamanic practices.`,
        available: `Available from all major books stores and online retailers. Available on <a href="https://www.amazon.co.uk/Shamanism-Archaic-Techniques-Princeton-Classics/dp/0691210667?dib=eyJ2IjoiMSJ9.1W8K2Ag_5RZfE9A50-_QN61tCJcRSWzC05pL7mPwBVWfrfRij0MZTKFzy4vb8DyZ7RLfKMVo903k-ndRD5YpAw.gVJYi1gZNnn6aTs3Et1651sfGzcp1zeLmI91oXIJfVw&dib_tag=se&keywords=Shamanism%3A+Archaic+Techniques+of+Ecstasy&nsdOptOutParam=true&qid=1735115271&s=books&sr=1-1" class="text-blue-600 underline hover:text-blue-800">amazon.co.uk</a>`,
        price: "Price: £16.50 (Paperback)",
        image: "https://m.media-amazon.com/images/I/71HWmDBgkyL._SL1500_.jpg",
      },
      {
        title: "Shamanic Drums",
        author: "",
        content: `Drumming is central to many shamanic practices, aiding in trance induction and spiritual journeys. Handcrafted drums made from natural materials are preferred for their resonant sound and traditional craftsmanship. Check out this colourful drum which is perfect for your shamanic journeying. Check out this beautiful 10” inch shamanic drum seamlessly combines tradition and craftsmanship. Its hand made with Siberian origins. Perfect for shamanic practice.`,
        available: "Available from Healing Sounds",
        price: "Price: £32.00",
        image:
          "https://www.carvedculture.com/cdn/shop/files/Kenyan-gourd-shaker-on-stick.jpg?v=1702924401&width=500",
      },
      {
        title: "White Sage incense sticks",
        author: "by elements",
        content:
          "Smudging involves burning herbs like sage or palo santo to cleanse spaces and individuals energetically. High-quality smudge sticks and palo santo are essential for effective purification rituals. Check out this sensual delights. White Sage incense sticks by elements.",
        available: `Available at <a href="https://www.hollandandbarrett.com/shop/product/elements-white-sage-20-incense-sticks-60050822" class="text-blue-600 underline hover:text-blue-800">Holland and Barret </a>`,
        price: "Price: £2.49",
        image:
          "https://www.nhproducts.com/user/products/large/White%20sage%20box.jpg",
      },
      {
        title: "Kenyan Gourd Guiro Shaker",
        author: "",
        content:
          "Rattles are used in ceremonies to invoke spirits and alter consciousness. Handcrafted rattles, often made with natural gourds or animal hides, are valued for their unique sound qualities. Kenyan Gourd Guiro Shaker",
        available: `Available at <a href="https://www.carvedculture.com/products/kenyan-gourd-shaker" class="text-blue-600 underline hover:text-blue-800">Carved Culture</a>`,
        price: "Price: £25",
        image:
          "https://www.carvedculture.com/cdn/shop/files/Kenyan-gourd-shaker-on-stick.jpg?v=1702924401&width=500",
      },

      {
        title: "Silver-Plated Shamanic Drum Necklace",
        author: "",
        content:
          "Adornments like necklaces and bracelets featuring symbols such as the Tree of Life or animal totems can serve as protective talismans and reminders of one's spiritual path. Check out this Shamanic Silver-Plated Shamanic Drum Necklace showcasing a, Sacred Circle Symbol priced £35.99. Available from SAFRANACCESSORY, on Etsy.",
        price: "Price: £35.99",
        available: `Available from SAFRANACCESSORY, on <a href="https://www.etsy.com/listing/1196164337/silver-plated-shamanic-drum-necklace" class="text-blue-600 underline hover:text-blue-800">Etsy</a>`,
        image:
          "https://i.etsystatic.com/34271369/r/il/87c131/6428936619/il_1588xN.6428936619_h7vo.jpg",
      },
    ],
  },
];

export const hotArticles: HotItem[] = [];
export const hotItems: HotItem[] = [...whatshotItems, ...hotArticles];
