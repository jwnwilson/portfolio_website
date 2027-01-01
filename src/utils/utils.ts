import { useRouter } from "next/router";
import { ARTICLES_LIST, SORTED_ARTICLES_BY_DATE } from "../../BLOG_CONSTANTS/_ARTICLES_LIST";
import { iArticle, iSEO } from "../shared/interfaces";
import { WEBSITE_NAME, WEBSITE_URL } from "../../BLOG_CONSTANTS/_BLOG_SETUP";
import { MOCK_ARTICLES_LIST } from "../constants/mocks";
import { isHiddenFromSearch, toPagePath } from "./seo";

const PUBLISHED_PATHS = SORTED_ARTICLES_BY_DATE.map((each) => each.path);

// env
const env = process.env.NODE_ENV;
export const IS_DEV_MODE = env === "development" ? true : false;

/**
 *
 * @param classes string
 * @returns string
 */
export const combineClasses = function (...classes: any): string {
  return classes.filter((item: any) => !!item).join(" ");
};

/**
 * Returns Article details from ARTICLES_LIST wrt the path
 * @returns iArticle
 */
export const getArticleDetails = (): iArticle => {
  const router = useRouter();
  const articlePath = "/pages" + router.pathname + ".tsx";
  return (
    MOCK_ARTICLES_LIST.filter((each) => each.path.includes(articlePath))[0] ||
    ARTICLES_LIST.filter((each) => each.path.includes(articlePath))[0]
  );
};

/**
 * Removes /pages from article path
 * @param path
 * @returns
 */
export const transformPath = (path = ""): string => {
  return path.replace("/pages", "").replace(".tsx", "");
};

/**
 * Removes /public from images path
 * @param path
 * @returns string
 */
export const transformImagePaths = (path = ""): string => {
  return path.replace("/public", "");
};

/**
 * Creates SEO Config from ArticleDetails.preview || ArticleDetails.seo ||  PAGE_SEO
 * @param PAGE_SEO : iSEO
 * @returns SEO config
 */
export const CREATE_SEO_CONFIG = (PAGE_SEO: iSEO) => {
  /**
   * We can create SEO Config from
   * ARTICLE_DETAILS or SEO object passed in article list or layout
   */
  const router = useRouter();
  const ARTICLE_DETAILS = getArticleDetails();

  // set url and path
  const origin =
    typeof window !== "undefined" && window.location.origin
      ? window.location.origin
      : "";
  const LOCAL_URL = IS_DEV_MODE ? origin : WEBSITE_URL ? WEBSITE_URL : origin;
  const LOCAL_PATH = toPagePath(
    ARTICLE_DETAILS ? transformPath(ARTICLE_DETAILS.path) : router.asPath
  );

  const meta_description =
    ARTICLE_DETAILS?.preview?.shortIntro || PAGE_SEO.description;

  const keywords = PAGE_SEO?.keywords || ARTICLE_DETAILS?.preview?.tags;
  const ogUrl = `${LOCAL_URL}${LOCAL_PATH}`;

  const ogImage = PAGE_SEO.ogImage
    ? `${LOCAL_URL}${transformImagePaths(PAGE_SEO?.ogImage)}`
    : `${LOCAL_URL}${
        ARTICLE_DETAILS?.preview.thumbnail
          ? transformImagePaths(ARTICLE_DETAILS?.preview.thumbnail)
          : null
      }`;

  const twitterHandle = PAGE_SEO?.twitterHandle || "";
  const author = ARTICLE_DETAILS
    ? ARTICLE_DETAILS?.preview.author.name
    : PAGE_SEO?.author;

  const title =
    router.asPath === "/"
      ? `${
          ARTICLE_DETAILS
            ? ARTICLE_DETAILS?.preview?.articleTitle
            : PAGE_SEO?.title
        }`
      : `${
          ARTICLE_DETAILS
            ? ARTICLE_DETAILS?.preview?.articleTitle
            : PAGE_SEO?.title
        } | ${WEBSITE_NAME}`;

  let seo_config = {
    title: title,
    description: meta_description,
    canonical: ogUrl,
    noindex: isHiddenFromSearch(router.pathname, PUBLISHED_PATHS),
    additionalMetaTags: [
      {
        property: "keywords",
        content: keywords,
      },
      {
        property: "al:web:url",
        content: ogUrl,
      },
    ],
    openGraph: {
      type: "website",
      locale: "en_GB",
      url: ogUrl,
      site_name: WEBSITE_NAME,
      images: [
        {
          url: ogImage,
          alt: title,
        },
      ],
    },
    twitter: {
      handle: twitterHandle,
      cardType: "summary_large_image",
    },
  };
  return seo_config;
};
