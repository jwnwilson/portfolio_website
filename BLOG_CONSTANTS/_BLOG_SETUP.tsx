import { IAuthor, iNavSetup, iSEO } from "../src/shared/interfaces";
import { AiFillGithub, AiFillMail, AiFillLinkedin, AiFillInstagram } from "react-icons/ai";

/**
 * EXAMPLE AUTHOR
 * 
 export const AUTHOR_NAME: IAuthor = {
    name: "Full Name",
    designation: "Work Designation",
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    profilePic: "",
     social: [
        {
            icon: <AiFillGithub />,
            link: 'https://github.com/'
        },
        {
            icon: <AiFillLinkedin />,
            link: 'https://www.linkedin.com/'
        },
    ]
}
 */

export const NOEL: IAuthor = {
    name: "Noel",
    designation: "Software Engineer",
    bio: "I'm an experienced full stack engineer, cloud architect and engineering manager",
    profilePic: "/images/anime_headshot.jpg",
    social: [
        {
            link: 'https://www.linkedin.com/in/noel-wilson-0a194225/',
            icon: <AiFillLinkedin />
        },
        {
            link: 'https://www.instagram.com/noelwilsonlon/',
            icon: <AiFillInstagram />
        }
    ]
}

export const MAYUR: IAuthor = {
    name: "Mayur Nalwala",
    designation: "Software Engineer",
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    profilePic: "",
    social: [
        {
            icon: <AiFillGithub />,
            link: 'https://github.com/nmayur'
        },
        {
            icon: <AiFillLinkedin />,
            link: 'https://www.linkedin.com/in/mayur-nalwala/'
        },
    ]
}

export const RUPALI: IAuthor = {
    name: "Rupali Yadav",
    designation: "IT Analyst",
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    profilePic: "",
    social: [
        {
            icon: <AiFillGithub />,
            link: 'https://github.com/rupali-yadav'
        },
        {
            icon: <AiFillLinkedin />,
            link: 'https://www.linkedin.com/in/rupali-yadav-087bb4112/'
        },
    ]
}


// This can your company name / your name etc for SEO purposes
export const WEBSITE_NAME: string = "Noel's Nonsense";
export const WEBSITE_URL: string = 'https://noel-wilson.co.uk';

export const CONTACT_EMAIL: string = 'jwnwilson@hotmail.co.uk';

/**
 * Order of the categories on the home page and the blog filters.
 * A category missing from this list still appears, after these ones.
 */
export const CATEGORY_ORDER: string[] = ['Experiments', 'Stories'];

/**
 * This is the main navigation setup.
 * navLinks are the links at the top of every page: add a page here to put it in the menu.
 * socials appear at the top and bottom of every page.
 */
export const PRIMARY_NAV: iNavSetup = {
    navLinks: [
        {
            label: 'Blog',
            path: '/blog'
        },
        {
            label: 'About Me',
            path: '/about-me'
        }
    ],
    socials: [
        {
            label: 'LinkedIn',
            link: 'https://www.linkedin.com/in/noel-wilson-0a194225/',
            icon: <AiFillLinkedin />
        },
        {
            label: 'Instagram',
            link: 'https://www.instagram.com/noelwilsonlon/',
            icon: <AiFillInstagram />
        },
        {
            label: 'Github',
            link: 'https://github.com/jwnwilson',
            icon: <AiFillGithub />
        },
        {
            label: 'Email',
            link: `mailto:${CONTACT_EMAIL}`,
            icon: <AiFillMail />
        },
    ]
}

export const DEFAULT_SEO: iSEO = {
    title: "Noel Wilson | Software Engineering & Leadership Blog",
    description: "Noel Wilson's blog on software engineering, cloud architecture, engineering leadership and team building — written from 15+ years of hands-on experience.",
    keywords: "noel wilson, leadership, management, team, software engineering, cloud architecture, python, typescript, react, fastapi",
    url: WEBSITE_URL,
    author: `${NOEL.name}`,
    twitterHandle: '',
    ogImage: '/public/images/anime_headshot_seo.jpg'
}