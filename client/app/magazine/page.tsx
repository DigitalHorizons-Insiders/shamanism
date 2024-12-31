"use client";

import dynamic from "next/dynamic";

const DynamicComponentWithNoSSR = dynamic(
  () => import("@/components/magazine/MagazineCompoent"),
  {
    ssr: false,
  }
);

function page() {
  return (
    <>
      <DynamicComponentWithNoSSR />
    </>
  );
}

export default page;
