// types.ts
export interface Article {
    _id: string;
    createdAt: string;
    heading: string;
    subHeading: string;
    content: string;
    backgroundImageUrl: string;
    category: string;
    author: string;
    authorInfo: string;
    authorBookImgUrl: string;
    htmlContent: string;
    month?: number;
    year?: number;
  }
  
  export interface Book {
    _id: string;
    bookName: string;
    description: string;
    imageUrl: string;
    price: string;
    availableOn: string;
    link: string;
    author: string;
  }
  
  // Constants for heights
  export const heights = {
    odd: {
      mobile: "300px",
      default: "450px",
      xl: "400px",
      "2xl": "450px",
    },
    even: {
      mobile: "250px",
      default: "350px",
      xl: "300px",
      "2xl": "350px",
    },
    bottom: {
      oddMobile: "250px",
      evenMobile: "250px",
      odd: "311px",
      even: "289px",
      xl: {
        odd: "290px",
        even: "270px",
      },
    },
  };
  
  // Background colors for cards
  export const bgColors = [
    "#354A18",
    "#118592",
    "#611A5F",
    "#2269B8",
    "#354A18",
    "#118592",
  ];
  
  // Sample books data
  export const dummyBooks = [
    {
      _id: "book1",
      bookName: "The Way of the Shaman",
      description:
        "Considered a foundational text in modern shamanic studies, Harner's book introduces core shamanism principles and provides practical exercises for beginners.",
      imageUrl:
        "https://d2f3g4tz6bbrel.cloudfront.net/retreat/1737453958976-51LfYqU4JIL._SY445_SX342_.jpg",
      price: "£12.99 (Paperback)",
      availableOn: "Available from all major books stores and online retailers.",
      link: "https://www.amazon.com",
      author: "Michael Harner",
    },
    {
      _id: "book2",
      bookName: "Shamanism: Archaic Techniques of Ecstasy",
      description:
        "This comprehensive study delves into shamanic traditions across various cultures, exploring rituals, symbols, and the role of shamans in society. Eliade's scholarly approach makes it a valuable resource for those seeking an in-depth understanding of shamanic practices.",
      imageUrl:
        "https://d2f3g4tz6bbrel.cloudfront.net/retreat/1737454068519-71HWmDBgkyL._SL1500_.jpg",
      price: "£16.50 (Paperback)",
      availableOn: "Available from all major book stores and online retailers.",
      link: "https://www.amazon.com",
      author: "Mircea Eliade",
    },
    {
      _id: "book3",
      bookName: "Spirit Hacking",
      description:
        "Shamanic Keys to Reclaim Your Personal Power, Transform Yourself, and Awaken by Shaman Durek. A sixth-generation shaman, Durek shares life-altering shamanic keys, allowing you to tap into your personal power 2 3 5 6. Through this book, you can banish fear and darkness from your life in favor of light, positivity, and strength2. Durek shares a rich legacy of ancient wisdom in a modern context, providing tools to navigate tumultuous times, helping you to emerge happier, lighter, and more vibrant than ever before 2 4.",
      imageUrl: "https://m.media-amazon.com/images/I/81IV7sb5WyL._SX385_.jpg",
      price: "£11.05 (Paperback)",
      availableOn: "Available from all major book stores and online retailers.",
      link: "https://www.amazon.com/Spirit-Hacking-Shaman-Durek-audiobook/dp/B07N8CP488/ref=sr_1_1?crid=MVJQR7QQDHO6&dib=eyJ2IjoiMSJ9.CpFqvTIKKaBUqWaGRutNqOsf8gPaZcC6wgwNAW-8Apf4924PGte09P8ey-90PkpEXO1836U8QNK6x61i_osrRG1gef_F66KNK-Vz66-NqC4nzCt3xY_nDAOnjI_gsgupqnWsoFcv_Rxbs31EGA8IRcOxk6rLzSToypextwUrTi3XDhMrw4BAdG8PAWYcEqmSB2bwUPBf2iyl20dcqQtZ16KO7utUakZnt_F0K4bagAA.BqS09nase8YSHlkwuhy-wiHz0N-HjsXXq77MjjaspZ0&dib_tag=se&keywords=spirit+hacking&qid=1739260518&sprefix=spir%2Caps%2C2300&sr=8-1",
      author: "Shaman Durek",
    },
    {
      _id: "book4",
      bookName: "Shamanic Healing: Traditional Medicine for the Modern World.",
      description:
        "This book explores how shamanic healing can be applied in the modern world, connecting traditional techniques in an accessible way. It offers insights into the core principles of shamanic healing, including the interconnectedness of all things and the power of spiritual connection for healing and well-being.",
      imageUrl: "https://m.media-amazon.com/images/I/71RwwYkopIL._SY522_.jpg",
      price: "£14.98 (Paperback)",
      availableOn: "Available from all major book stores and online retailers.",
      link: "https://www.amazon.com/Shamanic-Healing-Traditional-Medicine-Modern/dp/1620553767/ref=sr_1_5?crid=3PYYN0JJHROBF&dib=eyJ2IjoiMSJ9.cuUBfkTTfFEVbY3fDBAXXT_WqMWcijcSjJt6FH1KVkEVRpf6IkFqM90AZLsDYAKxYAkaDf6paVMFL4D0MUlMd31gBZYNsgAkCEJv-T9dfC9K0Fi2VRcuUT5mfpWmMaBTV7jDrWv00HziXBoktTZokAt7tZUYFQI8fuMjM4LlxGq28-ZadEjfSTYIMjZgFud6AErtmdhLdX8n7je-gL41F2AkY0T7vU0K9NIJNpyALh0A2woXPXQLndq2X4VKTW1RIG3Lim4fl-L61ZCzm4c_Bu-PcMiZWt0PX1BahO5XA08Fo-WkxqrUFHtoDYGeMYnQ4P_5Q7aPqD8vMGgbeHgWWeDmeGtc3CVrVuewksy4jSzdPzQM9TLSMm_W8puS1mqINVjaT8Dq02_iIdprSHtRdZKMS-_PT0DDE4tKnArpQ0VQHwjwtLTfjxhBNk1pFgjP.k1_IlJ-bY57diUD3Kszqf9WS4NBWyv68ZJLjCksjqSM&dib_tag=se&keywords=shamanic+healing&qid=1739261551&sprefix=shamanichealing%2Caps%2C383&sr=8-5",
      author: " Itzhak Beery",
    },
    {
      _id: "book5",
      bookName:
        "Of Water and the Spirit: Ritual, Magic and Initiation in the Life of an African Shaman. ",
      description:
        "This book delves into the shamanic traditions of the Dagara people of West Africa, emphasizing the profound connection between humans and the natural elements. It shares a personal journey of initiation into shamanism, offering a unique perspective on ritual, magic, and the role of the shaman in community and spiritual life.",
      imageUrl: "https://m.media-amazon.com/images/I/81DDehelEUL._SY522_.jpg",
      price: "£14.22 (Hardcover)",
      availableOn: "Available from all major book stores and online retailers.",
      link: "https://www.amazon.com/Water-Spirit-Initiation-African-Compass/dp/0140194967/ref=sr_1_1?crid=2AEHWIUVNKZFV&dib=eyJ2IjoiMSJ9.Sxs-3xjPrbNS-kEVIDz5IqFyiiRy6_sONjHgxJlojWri7doTmLDiSg8i0ryLqWhj6rLHkV0AXmyqyz2RTouFRjwH-uhWKpoIPnu1pgw8sYd9w4lF_JZY4SvzCeqZ0SohqvPxroANcRsveoMWHWaACoTc6MMUvlFskOhySf9rdi5fQdLr73TEvzjFsx0dny99viDU5m5QcAD2zLFq0AtIeM6d_0GrNA9qyL3N344J7Js.1PVR88SLzWlt9TSBVzQu567Ybs6rm_261KjfQQhXT5A&dib_tag=se&keywords=off+water+and+the+spirit&qid=1739265694&sprefix=of+water+and+the+spir%2Caps%2C373&sr=8-1",
      author: " Malidoma Patrice Some ",
    },
    {
      _id: "book6",
      bookName: "Soul Retrieval: Mending the Fragmented Self",
      description:
        "With warmth and compassion, Sandra Ingerman describes the dramatic results of combining soul retrieval with contemporary psychological concepts in this visionary work that revives the ancient shamanic tradition of soul retrieval for healing emotional and physical illness. This revised and updated edition includes a new afterword by the author.",
      imageUrl: "https://m.media-amazon.com/images/I/71p4PIcWmqL._SL1360_.jpg",
      price: "$9.99 (Paperback)",
      availableOn: "Available from all major book stores and online retailers.",
      link: "https://www.amazon.com/Soul-Retrieval-Mending-Fragmented-Self/dp/0061227862",
      author: "Sandra Ingerman",
    },
    {
      _id: "book7",
      bookName:
        "Awakening to the Spirit World: The Shamanic Path of Direct Revelation",
      description:
        "A comprehensive guide to the shamanic perspective on life, death, and the universe. This book provides practical techniques for connecting with the spirit realms, power animals, and spirit teachers. It includes traditional shamanic practices for healing and personal transformation.",
      imageUrl: "https://m.media-amazon.com/images/I/71ec3KaFTVL._SL1490_.jpg",
      price: "£17.99 (Paperback)",
      availableOn: "Available from all major book stores and online retailers.",
      link: "https://www.amazon.com/Awakening-Spirit-World-Shamanic-Revelation/dp/1591797500",
      author: "Sandra Ingerman and Hank Wesselman",
    },
  ];
  
  // Helper function to convert numeric month to name
  export const getMonthName = (monthNumber: number): string => {
    if (!monthNumber || monthNumber < 1 || monthNumber > 12) return "Unknown";
  
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
  
    return months[monthNumber - 1];
  };
  
  // Helper function for issue display
  export const getIssueDisplay = (article: { month?: number; year?: number }): string => {
    // Default fallback
    let displayText = "Latest Issue";
  
    // Check if month is available
    if (article.month) {
      displayText = `${getMonthName(article.month)} Issue`;
  
      // Add year if available with comma separator
      if (article.year) {
        displayText += `, ${article.year}`;
      }
    }
  
    return displayText;
  };