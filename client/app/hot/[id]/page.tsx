"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { HotItem, Section, hotItems } from "@/components/hot/WhatsHot";

const Header: React.FC<{
  title: string;
  month: string;
  year: string;
  body: string;
}> = ({ month, year, body }) => (
  <div className="relative h-[40vh] mb-24 flex justify-center snap-start">
    <div
      className="absolute inset-0 w-full"
      style={{
        backgroundImage: "url('/images/hot/background.jpg')",
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
        backgroundPositionX: "0% 100%",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 to-black"></div>
    </div>

    <div className="z-10 mx-auto px-4">
      <div className="absolute left-[50%] translate-x-[-50%] w-[80%] sm:w-[70%] bottom-[30%]">
        <p className="text-gray-800 bg-white w-fit mx-auto px-2 rounded-lg font-mono text-lg tracking-wider text-center mt-4 uppercase">
          {month} {year}
        </p>
        <h2 className="text-gray-200 text-4xl sm:text-5xl lg:text-6xl mb-6 uppercase text-center">
          <span className="font-polysans text-6xl sm:text-7xl lg:text-8xl">
            What&apos;s{" "}
          </span>
          <span className="font-polysans font-extrabold text-6xl sm:text-7xl lg:text-8xl">
            Hot
          </span>
        </h2>
        <p className="text-center font-inter text-lg text-gray-200 w-[60%] mx-auto mt-[1rem]">
          {body}
        </p>
      </div>
    </div>
  </div>
);

const SectionWithImage: React.FC<{ section: Section }> = ({ section }) => (
  <div className="grid grid-cols-1 md:grid-cols-12 gap-0 mb-24 md:w-2/3 xl:w-3/4 lg:w-3/4 justify-center mx-auto ">
    <div className="md:col-span-6 h-[400px] relative lg:mb-0 mb-12 flex-col items-end">
      <h2 className="text-2xl sm:text-3xl font-polysans uppercase font-bold mb-2 text-gray-800">
        {section.title}
      </h2>
      <p className="font-mono uppercase text-gray-700 text-sm mb-6">
        {section.author ? section.author : ""}
      </p>
      <p className="text-lg text-gray-800 leading-relaxed">{section.content}</p>
      <p className="mt-8 text-lg font-inter font-medium">{section.price}</p>
      <p
        className="text-lg text-gray-800 leading-relaxed mt-1"
        dangerouslySetInnerHTML={{ __html: section.available }}
      />
    </div>
    <div className="md:col-span-6 ">
      <img
        src={section.image}
        alt={section.title}
        className="w-[300px] object-contain opacity-90 my-auto justify-center transition-opacity duration-300 mx-auto items-center"
      />
    </div>
  </div>
);

const Divider = () => (
  <hr className="w-full mx-auto border-t border-gray-200 my-24" />
);

const ItemDetail: React.FC = () => {
  const params = useParams();
  const id = params.id;
  const [item, setItem] = useState<HotItem | undefined>(undefined);

  useEffect(() => {
    if (id) {
      const foundItem = hotItems.find((item) => item.id === Number(id));
      setItem(foundItem);
    }
  }, [id]);

  if (!item) {
    return <div>Item not found</div>;
  }

  return (
    <div className="w-full">
      <Header
        title={item.title}
        month={item.month}
        year={item.year}
        body={item.body}
      />

      <article className="max-w-7xl mx-auto px-4 sm:px-6">
        {item.sections?.map((section, index) => (
          <React.Fragment key={index}>
            <SectionWithImage section={section} />
            {index < item.sections.length - 1 && <Divider />}
          </React.Fragment>
        ))}
      </article>
    </div>
  );
};

export default ItemDetail;
