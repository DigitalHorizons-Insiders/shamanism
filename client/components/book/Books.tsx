import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

interface MovingBannerProps {
  direction?: "left" | "right";
  speed?: number;
  children: React.ReactNode;
}

const MovingBanner = ({
  direction = "left",
  speed = 20,
  children,
}: MovingBannerProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const duration = isHovered ? speed / 30 : speed;
  const initialX = direction === "left" ? "0%" : "-100%";
  const animateX = direction === "left" ? "-100%" : "0%";

  return (
    <div
      className="relative overflow-hidden w-full bg-[#03536E]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-[#03536E] to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#03536E] to-transparent z-10" />

      <div className="flex relative whitespace-nowrap">
        <motion.div
          className="flex-none py-4 px-4"
          initial={{ x: initialX }}
          animate={{ x: animateX }}
          transition={{
            duration: duration,
            repeat: Infinity,
            ease: "linear",
            repeatType: "loop",
          }}
        >
          {children}
        </motion.div>

        <motion.div
          className="flex-none py-4 px-4"
          initial={{ x: initialX }}
          animate={{ x: animateX }}
          transition={{
            duration: duration,
            repeat: Infinity,
            ease: "linear",
            repeatType: "loop",
          }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
};

const BookCarousel = () => {
  const sliderRef = useRef<Slider>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    switch (e.key) {
      case "ArrowLeft":
        e.preventDefault();
        sliderRef.current?.slickPrev();
        break;
      case "ArrowRight":
        e.preventDefault();
        sliderRef.current?.slickNext();
        break;
    }
  };

  const handleMouseEnter = () => {
    carouselRef.current?.focus();
  };

  const books = [
    {
      id: "book1",
      imageUrl:
        "https://d2f3g4tz6bbrel.cloudfront.net/retreat/1737453958976-51LfYqU4JIL._SY445_SX342_.jpg",
      title: "The Way of the Shaman",
      author: "Michael Harner",
      purchaseLink: "https://www.amazon.com",
    },
    {
      id: "book2",
      imageUrl:
        "https://d2f3g4tz6bbrel.cloudfront.net/retreat/1737454068519-71HWmDBgkyL._SL1500_.jpg",
      title: "Shamanism: Archaic Techniques of Ecstasy",
      author: "Mircea Eliade",
      purchaseLink: "https://www.amazon.com",
    },
    {
      id: "book3",
      imageUrl: "https://m.media-amazon.com/images/I/81IV7sb5WyL._SX385_.jpg",
      title: "Spirit Hacking",
      author: "Shaman Durek",
      purchaseLink:
        "https://www.amazon.com/Spirit-Hacking-Shaman-Durek-audiobook/dp/B07N8CP488/",
    },
    {
      id: "book4",
      imageUrl: "https://m.media-amazon.com/images/I/71RwwYkopIL._SY522_.jpg",
      title: "Shamanic Healing: Traditional Medicine for the Modern World",
      author: "Itzhak Beery",
      purchaseLink:
        "https://www.amazon.com/Shamanic-Healing-Traditional-Medicine-Modern/dp/1620553767/",
    },
    {
      id: "book5",
      imageUrl: "https://m.media-amazon.com/images/I/81DDehelEUL._SY522_.jpg",
      title: "Of Water and the Spirit",
      author: "Malidoma Patrice Some",
      purchaseLink:
        "https://www.amazon.com/Water-Spirit-Initiation-African-Compass/dp/0140194967/",
    },
    {
      id: "book6",
      imageUrl: "https://m.media-amazon.com/images/I/71p4PIcWmqL._SL1360_.jpg",
      title: "Soul Retrieval: Mending the Fragmented Self",
      author: "Sandra Ingerman",
      purchaseLink:
        "https://www.amazon.com/Soul-Retrieval-Mending-Fragmented-Self/dp/0061227862",
    },
    {
      id: "book7",
      imageUrl: "https://m.media-amazon.com/images/I/71ec3KaFTVL._SL1490_.jpg",
      title: "Awakening to the Spirit World",
      author: "Sandra Ingerman and Hank Wesselman",
      purchaseLink:
        "https://www.amazon.com/Awakening-Spirit-World-Shamanic-Revelation/dp/1591797500",
    },
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4.4,
    slidesToScroll: 1,
    arrows: true,
    swipeToSlide: true,
    touchThreshold: 10,
    autoplay: false,
    centerMode: true,
    centerPadding: "60px",
    responsive: [
      {
        breakpoint: 1440,
        settings: {
          slidesToShow: 4.69,
          centerPadding: "60px",
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3.65,
          centerPadding: "50px",
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2.65,
          centerPadding: "40px",
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          centerMode: true,
          centerPadding: "60px",
          infinite: true,
        },
      },
    ],
  };

  return (
    <div className="w-full bg-white">
      <MovingBanner direction="right" speed={20}>
  <h2 className="text-2xl font-semibold text-white flex items-center">
    <span>What&apos;s Trending in Books?</span>
    <span className="mx-3">🔥</span>
    <span>New & Noteworthy Reads</span>
    <span className="mx-3">📚</span>
    <span>Discover Amazing Stories</span>
  </h2>
</MovingBanner>

      <div
        ref={carouselRef}
        className="carousel-wrapper w-full gap-80 overflow-hidden py-8 bg-gray-50"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={handleMouseEnter}
      >
        <div className="w-full relative px-0">
          <Slider ref={sliderRef} {...settings}>
            {books.map((book) => (
              <div key={book.id} className="book-slide">
                <div className="group relative px-2">
                  <a
                    href={book.purchaseLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block transform transition-all duration-300 hover:scale-105"
                  >
                    <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-lg">
                      <img
                        src={book.imageUrl}
                        alt={book.title}
                        className="w-full h-full object-cover"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <h3 className="text-lg font-bold text-white mb-1 truncate">
                          {book.title}
                        </h3>
                        <p className="text-sm text-gray-200">{book.author}</p>
                        <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-100">
                          <span className="inline-block bg-white/20 text-white text-sm px-3 py-1 rounded-full">
                            View Details →
                          </span>
                        </div>
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>

      <MovingBanner direction="left" speed={20}>
  <h2 className="text-2xl font-semibold text-white flex items-center">
    <span>Subscribe to Stay Updated</span>
    <span className="mx-3">🔥</span>
    <span>Follow the path to Shamanism</span>
    <span className="mx-3">✨</span>
    <span>Join Our Community Today</span>
  </h2>
</MovingBanner>

      <style jsx>{`
        .carousel-wrapper {
          background: white;
          margin: 0;
          padding: 3rem 0;
          width: 100vw;
          position: relative;
          left: 50%;
          right: 50%;
          margin-left: -50vw;
          margin-right: -50vw;
        }
        .slick-track {
          display: flex !important;
          align-items: center;
        }
        .book-slide {
          height: 100%;
          transition: all 0.3s ease;
          padding: 0 0.5rem;
        }
        .slick-slide {
          opacity: 0.5;
          transition: all 0.3s ease;
          transform: scale(0.9);
        }
        .slick-current {
          opacity: 1;
          transform: scale(1);
        }
        .slick-active {
          opacity: 1;
        }
        .slick-list {
          overflow: visible !important;
          margin: 0;
          padding: 0;
        }
        @media (max-width: 768px) {
          .slick-list {
            overflow: hidden !important;
          }
          .slick-slide:not(.slick-current) {
            opacity: 0.5;
            transform: scale(0.85);
          }
          .slick-current {
            opacity: 1;
            transform: scale(1);
          }

          .slick-slide {
            margin: 0 0.5rem; /* Reduced margin for mobile */
          }
        }
      `}</style>
    </div>
  );
};

export default BookCarousel;
