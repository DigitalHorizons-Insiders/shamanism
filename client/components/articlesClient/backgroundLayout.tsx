export default function BackgroundLayout({ children }: { children: React.ReactNode }) {
    return (
      <section className="relative w-full h-full flex justify-center">
        <div
          className="absolute inset-0 w-full min-h-screen"
          style={{
            backgroundImage: "url('/images/articles/article_bg.jpg')",
            backgroundSize: "cover",
          }}
        >
          <div className="absolute inset-0 bg-black opacity-80"></div>
        </div>
        {children}
      </section>
    );
  }