"use client";

function page() {
  return (
    <>
      <div
        style={{
          position: "relative",
          paddingTop: "max(60%, 1200px)",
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
          src="https://online.fliphtml5.com/rajeshbasnet/dxqw/index.html"
          seamless="seamless"
          scrolling="no"
          frameBorder="0"
          allowTransparency="true"
          allowFullScreen={true}
          title="Flipbook Viewer"
        ></iframe>
      </div>
    </>
  );
}

export default page;
