"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function FlipBookViewMagazine() {
  const searchParams = useSearchParams();
  const flipBookRoute = searchParams.get("route");
  const decodedFlipBookRoute = atob(flipBookRoute as string);

  if (decodedFlipBookRoute) {
    return (
      <>
        <div
          style={{
            position: "relative",
            paddingTop: "max(60%, 300px)",
            width: "100%",
            height: "800px",
          }}
        >
          <iframe
            style={{
              position: "absolute",
              border: "none",
              width: "100%",
              height: "100%",
              left: 0,
              top: 0,
            }}
            src={`${decodedFlipBookRoute}`}
            seamless
            scrolling="no"
            frameBorder="0"
            allowTransparency
            allowFullScreen={true}
            title="Flipbook Viewer"
          ></iframe>
        </div>
      </>
    );
  }
}

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <FlipBookViewMagazine />
    </Suspense>
  );
}