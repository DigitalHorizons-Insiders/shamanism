import React from "react";
import parse from "html-react-parser";
import { getAccentColors } from "./accentColor";
import styles from "./articleTemplate.module.css";

interface ArticleTemplateProps {
  heading: string;
  subHeading?: string | null;
  author?: string | null;
  content?: string | null;
  htmlContent?: string | null;
  backgroundImageUrl?: string | null;
}

// Older articles ship their own banner and <style> block inside htmlContent.
export const hasOwnDesign = (html?: string | null) =>
  /<style[\s>]/i.test(html || "");

const normalise = (text: string) => text.replace(/\s+/g, " ").trim();

const htmlToText = (html: string) =>
  normalise(html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " "));

// Intro paragraphs, without text already shown in the banner or the body
const getIntro = (
  content?: string | null,
  subHeading?: string | null,
  htmlContent?: string | null
) => {
  let intro = (content || "").trim();
  const sub = (subHeading || "").trim();
  if (sub && intro.startsWith(sub)) intro = intro.slice(sub.length);
  const body = htmlToText(htmlContent || "");
  return intro
    .split(/\n+/)
    .map(normalise)
    .filter((paragraph) => paragraph && !body.includes(paragraph));
};

/** Default article design, for articles whose HTML has no design of its own. */
export default function ArticleTemplate({
  heading,
  subHeading,
  author,
  content,
  htmlContent,
  backgroundImageUrl,
}: ArticleTemplateProps) {
  const title = heading.trim();
  const intro = getIntro(content, subHeading, htmlContent);
  // Without a colour in the article, the CSS falls back to the default palette
  const colors = getAccentColors(htmlContent);
  const colorVars = colors
    ? ({
        "--article-accent": colors.accent,
        "--article-on-dark": colors.onDark,
        "--article-box": colors.box,
      } as React.CSSProperties)
    : undefined;

  return (
    <div className={styles.container} style={colorVars}>
      <header
        className={styles.header}
        style={
          backgroundImageUrl
            ? { backgroundImage: `url("${backgroundImageUrl}")` }
            : undefined
        }
      >
        <div className={styles.overlay} />
        <div className={styles.headerContent}>
          <h1
            className={`${styles.title} ${
              title.length > 40 ? styles.longTitle : ""
            }`}
          >
            {title}
          </h1>
          {subHeading?.trim() && (
            <p className={styles.subtitle}>{subHeading.trim()}</p>
          )}
          {author?.trim() && (
            <p className={styles.author}>AUTHOR: {author.trim()}</p>
          )}
        </div>
      </header>

      <div className={styles.section}>
        {intro.length > 0 && (
          <div className={styles.intro}>
            {intro.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        )}
        <div className={styles.content}>{parse(htmlContent || "")}</div>
      </div>

      <div className={styles.divider} />
    </div>
  );
}
