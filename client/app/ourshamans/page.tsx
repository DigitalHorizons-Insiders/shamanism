import Image from "next/image";
import ClientWrapper from "@/components/ClientWrapper";
import { ShamansClient } from "@/components/ourShamansClient/shamansClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Our Shamans - Wisdom Keepers | Shamanism Digital Magazine',
  description: 'Discover our respected shamanic healers and spiritual teachers from ancient traditions worldwide. Learn about their healing practices, ceremonies, and spiritual wisdom.',
  keywords: 'shamans, spiritual healers, Q\'ero tradition, Andean wisdom, shamanic healing, spiritual teachers, indigenous wisdom, sacred ceremonies',
  openGraph: {
    title: 'Our Shamans - Wisdom Keepers | Shamanism Digital Magazine',
    description: 'Meet our respected shamanic healers and spiritual teachers preserving ancient wisdom traditions. Experience healing ceremonies and spiritual teachings.',
    images: [
      {
        url: '/images/shared/primary_logo.png',
        width: 1200,
        height: 630,
        alt: 'Shamanic Healers and Wisdom Keepers'
      }
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Shamans - Wisdom Keepers | Shamanism Digital Magazine',
    description: 'Discover authentic shamanic healers and spiritual teachers sharing ancient wisdom traditions.',
    images: ['/images/shared/primary_logo.png'],
  }
}
const OurShamans: React.FC = () => {
  const shamanSchemaMarkup = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": [
        {
          "@type": "Person",
          "name": "Maestra Lena Franklin",
          "jobTitle": "Integrative Psychotherapist and Shamanic Healer",
          "description": "An integrative psychotherapist and mindfulness teacher merging Eastern spiritual practices with modern therapeutic techniques.",
          "image": "/images/ourshamans/profiles/lena.png",
          "knowsAbout": ["Mindfulness", "Energy Healing", "Shamanic Journeying", "Clinical Psychology"]
        },
        {
          "@type": "Person",
          "name": "Maestro Jeff Glattstein",
          "jobTitle": "Shamanic Healer and Teacher",
          "description": "An internationally respected shamanic healer trained in indigenous wisdom traditions from the Andes, Amazon, and Central America.",
          "image": "/images/ourshamans/profiles/jeff.jpeg",
          "knowsAbout": ["Soul Retrieval", "Energy Medicine", "Ceremonial Practices", "Shamanic Wisdom"]
        },
        {
          "@type": "Person",
          "name": "Yogi Maharaj",
          "jobTitle": "Yoga Master and Holistic Healer",
          "description": "A spiritual leader and yoga master combining ancient yogic wisdom with modern healing techniques.",
          "image": "/images/ourshamans/profiles/yogimaharaj.jpeg",
          "knowsAbout": ["Yoga", "Meditation", "Ayurveda", "Energy Healing"]
        },
        {
          "@type": "Person",
          "name": "Don Agustín Quispe Q'ero",
          "jobTitle": "Q'ero Elder and Andean Priest",
          "description": "A revered elder from the Q'ero Nation, preserving ancient Incan spiritual practices and wisdom.",
          "image": "/images/ourshamans/profiles/augustin.jpeg",
          "knowsAbout": ["Andean Shamanism", "Despacho Ceremonies", "Q'ero Traditions", "Energy Healing"]
        },
        {
          "@type": "Person",
          "name": "Don Beto Quechua",
          "jobTitle": "Quechua Shaman and Spiritual Elder",
          "description": "A traditional healer from the Quechua community specializing in Andean spiritual practices and plant medicine.",
          "image": "/images/ourshamans/profiles/beto.jpeg",
          "knowsAbout": ["Plant Medicine", "Despacho Ceremonies", "Andean Healing", "Traditional Ceremonies"]
        },
        {
          "@type": "Person",
          "name": "Santos Q'ero",
          "jobTitle": "Q'ero Shaman and Spiritual Leader",
          "description": "An Andean shaman preserving Q'ero traditions and sharing ancestral wisdom through ceremonies and teachings.",
          "image": "/images/ourshamans/profiles/santos.jpeg",
          "knowsAbout": ["Q'ero Traditions", "Despacho Ceremonies", "Energy Work", "Andean Cosmology"]
        }
      ]
    },
    "publisher": {
      "@type": "Organization",
      "name": "Shamanism Digital Magazine",
      "description": "A digital magazine dedicated to sharing authentic shamanic wisdom and spiritual teachings."
    }
  }
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(shamanSchemaMarkup) }}
      />
      <ClientWrapper>
        <section className="relative h-[40vh] w-full flex justify-center snap-start">
          <div
            className="absolute inset-0 w-full h-full"
            style={{
              backgroundImage: `url("/images/ourshamans/background.png")`,
              backgroundSize: "contain",
              backgroundPosition: "0% 100%",
              backgroundAttachment: "fixed",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-gray-950/0 to-gray-900/80"></div>
          </div>

          <div className="absolute left-[50%] translate-x-[-50%] bottom-[15%]">
            <p className="text-gray-100 text-base xl:text-xs 2xl:text-lg font-mono uppercase text-center">
              Wisdom Keepers: Shamans of the Sacred Path
            </p>
            <h2 className="text-white md:text-5xl lg:text-6xl mb-[4rem] uppercase text-center">
              <span className="font-primary text-5xl md:text-8xl xl:text-6xl 2xl:text-8xl">
                Our{" "}
              </span>
              <span className="font-primary font-extrabold text-5xl md:text-8xl xl:text-6xl 2xl:text-8xl">
                Shamans
              </span>
            </h2>
          </div>
        </section>
      </ClientWrapper>

      <section className="my-36 mb-28 max-w-7xl mx-auto">
        <div className="flex items-start">
          <div className="w-[50%] rounded-lg lg:mr-12 xl:mr-3 2xl:mr-12">
            <Image
              width={400}
              height={400}
              alt="first-image"
              src={"/images/ourshamans/first.jpg"}
              className="object-cover hidden lg:block mr-0 xl:ml-[10rem] 2xl:ml-0 rounded-lg object-center w-full h-full xl:w-[65%] 2xl:w-full 2xl:h-full"
            />
          </div>

          <section className="flex h-fit justify-center flex-col lg:w-1/2 xl:w-[35%] 2xl:w-1/2">
            <p className="text-xs xl:text-[9px] 2xl:text-xs font-secondary text-[#F2842D] uppercase">
              Wisdom Keepers
            </p>
            <h2 className="text-4xl xl:text-2xl 2xl:text-4xl font-primary font-semibold text-gray-800 mt-4 xl:mt-2 2xl:mt-4">
              Shamans of the Sacred Path
            </h2>
            <p className="font-secondary text-base xl:text-xs 2xl:text-base text-gray-600 mt-8 xl:mt-6 2xl:mt-8">
              The following profiles highlight the profound wisdom and healing traditions of some of the
              most revered shamans from around the world. Each of these spiritual leaders embodies a
              unique connection to the Earth, the sacred, and the ancient practices that have been
              passed down through generations. Whether from the high Andes of Peru, the Amazon
              rainforest, or the broader spiritual landscapes, their teachings and ceremonies offer
              profound insight into the deep relationship between humans and the natural world. These
              shamans invite us to journey into the heart of ancient traditions, where healing,
              transformation, and spiritual awakening await.
            </p>
          </section>
        </div>
      </section>
      <ShamansClient />
    </>
  );
};

export default OurShamans;