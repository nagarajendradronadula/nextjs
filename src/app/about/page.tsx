import { Metadata } from "next"

export const metadata: Metadata = {
    title: "About Page | About Us",
    description: "This is a Page with a lot of keywords for an About Us Page",
    keywords: "about, dnr, nextjs, next, ai, training",
    twitter: {
        card: "summary_large_image",
        title: "About Page",
        description: "This is a Page with a lot of keywords for an About Us Page",
        creator: "@daniel_nunez_r",
    }
}

export default function About() {
    return (
        <>
            <h1>About Page</h1>
        </>
    )
}