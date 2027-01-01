import Link from "next/link";
import { ReactNode } from "react";
import { transformPath } from "../../utils/utils";

interface IImageLink {
  href: string;
  className?: string;
  children?: ReactNode;
}

/**
 * Makes an image clickable when a text link beside it goes to the same page.
 * Keyboards and screen readers skip it, so they don't meet the same link twice.
 */
const ImageLink = ({ href, className, children }: IImageLink) => (
  <Link href={transformPath(href)}>
    <a className={className} tabIndex={-1} aria-hidden="true">
      {children}
    </a>
  </Link>
);

export default ImageLink;
