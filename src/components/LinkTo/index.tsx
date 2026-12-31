import Link from "next/link"
import { transformPath } from "../../utils/utils"

interface iLinkTo {
    href: string,
    passHref?: boolean,
    newTab?: boolean,
    children?: any,
    external?: boolean,
    className?: string,
    /** Name read out by screen readers, for links that only show an icon. */
    label?: string,
    /** Marks the link as the one currently chosen. */
    isCurrent?: boolean
}

const LinkTo = ({ href, passHref = true, newTab = false, external = false, children, className, label, isCurrent }: iLinkTo) => {
    if (newTab || external) {
        return (
            <a href={transformPath(href)} className={className} aria-label={label} target="_blank" rel="noopener noreferrer">
                {children}
            </a>
        )
    }
    return (
        <Link href={transformPath(href)} passHref={passHref}>
            <a className={className} aria-label={label} aria-current={isCurrent ? "true" : undefined}>
                {children}
            </a>
        </Link>
    )
}

export default LinkTo
