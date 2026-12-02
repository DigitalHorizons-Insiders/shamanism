import React from "react";
import Image from "next/image";
import parse, {
  domToReact,
  Element,
  Text,
  type DOMNode,
  type HTMLReactParserOptions,
} from "html-react-parser";

interface ArticleDetailProps {
  article: {
    heading: string;
    subHeading?: string | null;
    backgroundImageUrl?: string | null;
    author?: string | null;
    htmlContent?: string | null;
  };
}

const isTag = (node: DOMNode): node is Element => node instanceof Element;

const textOf = (node: DOMNode): string => {
  if (node instanceof Text) return node.data;
  if (isTag(node)) return (node.children as DOMNode[]).map(textOf).join("");
  return "";
};

// Children that carry content: skips whitespace-only text and line breaks
const contentChildren = (element: Element) =>
  (element.children as DOMNode[]).filter(
    (child) =>
      !(child instanceof Text && !child.data.trim()) &&
      !(isTag(child) && child.name === "br")
  );

const sizeDeclaration = /(?:^|;)\s*(?:max-)?(?:width|height)\s*:[^;]*/gi;

// The editor saves a resized image's width (often the full column, e.g. "1173.5px"),
// which stretches small or tall images. Keep that width only as an upper bound so an
// image is never enlarged past its own size; the stylesheet caps its height.
const fitImage = (image: Element) => {
  const { width, style = "" } = image.attribs;
  const styleWidth = style.match(/(?:^|;)\s*width\s*:\s*([^;]+)/i)?.[1]?.trim();
  const editorWidth =
    styleWidth || (width && /^\d+(\.\d+)?$/.test(width) ? `${width}px` : width);

  const rest = style.replace(sizeDeclaration, "").replace(/^[\s;]+|[\s;]+$/g, "");
  const maxWidth = editorWidth ? `max-width: min(100%, ${editorWidth})` : "";
  const fitted = [rest, maxWidth].filter(Boolean).join("; ");

  delete image.attribs.width;
  delete image.attribs.height;
  if (fitted) image.attribs.style = fitted;
  else delete image.attribs.style;
};

const parserOptions: HTMLReactParserOptions = {
  replace(node) {
    if (isTag(node) && node.name === "img") {
      fitImage(node);
      return;
    }

    if (!isTag(node) || node.name !== "p") return;

    const children = contentChildren(node);
    if (children.length === 0) return <></>;

    const only = children.length === 1 && isTag(children[0]) ? children[0] : null;
    if (!only) return;

    const length = textOf(only).trim().length;

    // A short paragraph that is only bold text is a section heading
    if ((only.name === "strong" || only.name === "b") && length <= 90) {
      return <h2>{domToReact(only.children as DOMNode[], parserOptions)}</h2>;
    }

    // A short paragraph that is only italic text is a pull quote
    if ((only.name === "em" || only.name === "i") && length <= 220) {
      return (
        <blockquote>
          {domToReact(only.children as DOMNode[], parserOptions)}
        </blockquote>
      );
    }
  },
};

// Gives articles written in the admin panel's editor the same look as the designed pages
// from the old uploader: an image hero carrying the title, then the text in a wide column.
const ArticleDetail: React.FC<ArticleDetailProps> = ({ article }) => {
  const { heading, subHeading, backgroundImageUrl, author } = article;
  const htmlContent = article.htmlContent?.trim() ?? "";

  return (
    <article className="article-detail">
      <header className="article-hero">
        {backgroundImageUrl && (
          <Image
            src={backgroundImageUrl}
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 70vw"
            className="object-cover"
          />
        )}
        <div className="article-hero-overlay" />

        <div className="article-hero-text">
          <h1 className="article-hero-heading">{heading}</h1>
          {subHeading && (
            <p className="article-hero-subheading">{subHeading}</p>
          )}
          {author && <p className="article-hero-author">AUTHOR: {author}</p>}
        </div>
      </header>

      {htmlContent && (
        <div className="article-body">{parse(htmlContent, parserOptions)}</div>
      )}
    </article>
  );
};

export default ArticleDetail;
