import { Suspense } from "react";
import ArticleNavigation from "../../components/articlesClient/articlesNavigation";
import ArticleContent from "../../components/articlesClient/articlesContent";
import BackgroundLayout from "../../components/articlesClient/backgroundLayout";

export default async function ArticlesPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const category = searchParams.category || "Articles";

  return (
    <div className="w-full min-h-screen">
      <BackgroundLayout>
        <div className="z-10 w-full px-4 md:px-6 lg:w-[65%] xl:w-[60%] 2xl:w-[55%] mx-auto mt-28 lg:mt-[8rem] xl:mt-[9rem] 2xl:mt-[15rem]">
          <h1 className="text-2xl md:text-4xl lg:text-[50px] xl:text-[50px] 2xl:text-[60px] ml-2 leading-tight lg:leading-[1] font-primary font-extrabold text-gray-300 mb-8 lg:mb-12 xl:mb-14 2xl:mb-16">
            <span className="block">Discovering the Harmony</span>
            <span className="block">Between Spirit and Nature</span>
          </h1>

          <ArticleNavigation currentCategory={category} />

          <Suspense fallback={<div>Loading...</div>}>
            <ArticleContent category={category} />
          </Suspense>
        </div>
      </BackgroundLayout>
    </div>
  );
}