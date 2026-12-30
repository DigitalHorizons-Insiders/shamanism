"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

// The route param is the base64-encoded URL of the flipbook
const decodeRoute = (route: string | null) => {
  if (!route) return null;
  try {
    const url = atob(route);
    return /^https?:\/\//i.test(url) ? url : null;
  } catch {
    return null;
  }
};

function FlipBookViewMagazine() {
  const searchParams = useSearchParams();
  const flipBookRoute = searchParams.get("route");
  const decodedFlipBookRoute = decodeRoute(flipBookRoute);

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
            scrolling="no"
            frameBorder="0"
            allowFullScreen={true}
            title="Flipbook Viewer"
          ></iframe>
        </div>
      </>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <p className="text-gray-600">This magazine is not available.</p>
      <Link href="/magazines" className="text-[#F2842D] underline">
        View all magazines
      </Link>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <FlipBookViewMagazine />
    </Suspense>
  );
}