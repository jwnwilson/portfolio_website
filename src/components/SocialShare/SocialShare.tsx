import { MouseEvent, useEffect, useState } from "react";
import { AiFillFacebook, AiFillTwitterCircle } from "react-icons/ai";
import { BsFillShareFill, BsLink45Deg, BsLinkedin } from "react-icons/bs";
import { WEBSITE_URL } from "../../../BLOG_CONSTANTS/_BLOG_SETUP";
import { GAEvent } from "../../../google";
import { combineClasses } from "../../utils/utils";

const SHARE_TEXT = "Check out this article!!";
const POPUP_FEATURES = "width=600,height=500";
const MESSAGE_DURATION_MS = 2000;
const ICON_BUTTON = "flex h-11 w-11 items-center justify-center";

const getShareLinks = (pageUrl: string) => {
  const url = encodeURIComponent(pageUrl);
  const text = encodeURIComponent(SHARE_TEXT);
  return [
    {
      name: "facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      icon: <AiFillFacebook className="text-[30px]" />,
    },
    {
      name: "twitter",
      href: `https://twitter.com/share?text=${text}&url=${url}`,
      icon: <AiFillTwitterCircle className="text-[30px]" />,
    },
    {
      name: "linkedin",
      href: `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${text}`,
      icon: <BsLinkedin className="text-[25px]" />,
    },
  ];
};

const trackShareEvent = (label: string) =>
  GAEvent({ action: "share_clicked", event_category: "click", label, value: null });

const SocialShare = () => {
  // Set after loading: the pages are built ahead of time, when the address isn't known.
  const [pageUrl, setPageUrl] = useState(WEBSITE_URL);
  const [canUseShareSheet, setCanUseShareSheet] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setPageUrl(window.location.href);
    setCanUseShareSheet(typeof navigator.share === "function");
  }, []);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), MESSAGE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [message]);

  const openPopup = (event: MouseEvent, name: string, href: string) => {
    trackShareEvent(`${name}_share_clicked`);
    // If the browser blocks the popup, the link opens normally instead.
    if (window.open(href, "popup", POPUP_FEATURES)) event.preventDefault();
  };

  const copyLink = async () => {
    trackShareEvent("copy_clipboard_clicked");
    try {
      await navigator.clipboard.writeText(pageUrl);
      setMessage("Link copied");
    } catch {
      setMessage("Couldn't copy the link. Copy it from the address bar instead.");
    }
  };

  const openShareSheet = async () => {
    trackShareEvent("native_share_clicked");
    try {
      await navigator.share({ text: document.title, url: pageUrl });
    } catch (error) {
      const isCancelled = error instanceof DOMException && error.name === "AbortError";
      if (!isCancelled) setMessage("Couldn't open sharing. Copy the link instead.");
    }
  };

  return (
    <>
      <div className="-ml-2 flex flex-wrap items-center">
        {getShareLinks(pageUrl).map(({ name, href, icon }) => (
          <a
            key={name}
            href={href}
            aria-label={`Share on ${name}`}
            target="_blank"
            rel="noopener noreferrer"
            className={ICON_BUTTON}
            onClick={(event) => openPopup(event, name, href)}
          >
            {icon}
          </a>
        ))}
        <button type="button" aria-label="Copy link" className={ICON_BUTTON} onClick={copyLink}>
          <BsLink45Deg className="text-[30px]" />
        </button>
        {canUseShareSheet && (
          <button type="button" aria-label="More ways to share" className={ICON_BUTTON} onClick={openShareSheet}>
            <BsFillShareFill className="text-[22px]" />
          </button>
        )}
      </div>
      <p
        role="status"
        className={combineClasses(
          "pointer-events-none fixed bottom-6 right-6 m-0 rounded-xl bg-ink px-5 py-3 text-lg font-semibold text-white ring-1 ring-grass transition-opacity",
          message ? "opacity-100" : "opacity-0"
        )}
      >
        {message}
      </p>
    </>
  );
};

export default SocialShare;
