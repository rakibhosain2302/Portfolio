/*
 * Site-wide SEO settings — one place to change name, URL and copy.
 *
 * SITE_URL resolution:
 *   1. NEXT_PUBLIC_SITE_URL  (set this when you add a custom domain)
 *   2. VERCEL_PROJECT_PRODUCTION_URL  (set automatically by Vercel)
 *   3. http://localhost:3000  (local development)
 */
const fromVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : null;

export const SITE_URL = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    fromVercel ||
    "http://localhost:3000"
).replace(/\/+$/, "");

export const site = {
    name: "Rakib Hosain",
    title: "Rakib Hosain | Full Stack Software Developer — Laravel, React.js & Next.js",
    shortTitle: "Rakib Hosain — Full Stack Developer",
    description:
        "Rakib Hosain is a Full Stack Software Developer in Dhaka, Bangladesh, building fast, secure and scalable web applications with Laravel, PHP, React.js and Next.js. Explore projects, services and experience.",
    jobTitle: "Software Developer",
    company: "Notore IT Ltd.",
    location: { city: "Dhaka", country: "Bangladesh", countryCode: "BD" },
    email: "rakibhosain.webdev@gmail.com",
    phone: "+8801648306577",
    github: "https://github.com/rakibhosain2302",
    // add LinkedIn etc. here once the profiles are public
    sameAs: ["https://github.com/rakibhosain2302"],
    keywords: [
        "Rakib Hosain",
        "Rakib Hosain portfolio",
        "Full Stack Developer",
        "Full Stack Software Developer",
        "Laravel Developer",
        "React Developer",
        "Next.js Developer",
        "PHP Developer",
        "Web Developer Bangladesh",
        "Laravel Developer Bangladesh",
        "Full Stack Developer Dhaka",
        "Software Developer Bangladesh",
    ],
    knowsAbout: [
        "Laravel", "PHP", "React.js", "Next.js", "JavaScript", "MySQL", "MariaDB",
        "REST APIs", "Redis", "WebSocket", "Payment Gateway Integration",
        "Tailwind CSS", "Bootstrap", "Git", "Linux", "cPanel",
    ],
    education: ["Northern University Bangladesh", "Chattogram Polytechnic Institute"],
};
