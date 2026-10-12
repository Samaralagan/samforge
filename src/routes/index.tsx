import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/zelvo/Navbar";
import { Hero } from "@/components/zelvo/Hero";
import { Services } from "@/components/zelvo/Services";
import { Why } from "@/components/zelvo/Why";
import { Process } from "@/components/zelvo/Process";
import { Tech } from "@/components/zelvo/Tech";
import { Work } from "@/components/zelvo/Work";
import { Security } from "@/components/zelvo/Security";
import { Contact } from "@/components/zelvo/Contact";
import { Footer } from "@/components/zelvo/Footer";
import { CookieBanner } from "@/components/zelvo/CookieBanner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "samaralagan — Frontend & Backend Web Development" },
      {
        name: "description",
        content:
          "samaralagan builds modern web applications, SaaS platforms, business websites, and full-stack solutions focused on performance and clean code.",
      },
      { property: "og:title", content: "samaralagan — Web Development, Front to Back" },
      { property: "og:description", content: "Freelance web developer specializing in frontend & backend — building fast, clean, production-ready web apps." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "samaralagan",
          url: "/",
          description: "Web development studio specialising in frontend, backend, full-stack apps, SaaS platforms, and business websites.",
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      
      <Process />
      <Tech />
      <Work />
      
      <Contact />
      <Footer />
      <CookieBanner />
    </main>
  );
}
