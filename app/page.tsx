import fs from "fs";
import path from "path";
import Script from "next/script";

export const dynamic = "force-static";

function readPortfolioBody() {
  const file = path.join(process.cwd(), "public", "index.html");
  const html = fs.readFileSync(file, "utf-8");
  const m = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  return m ? m[1] : html;
}

export default function Home() {
  const bodyHtml = readPortfolioBody()
    .replace(/<script[^>]*src="\/script\.js"[^>]*><\/script>/g, "")
    .replace(/<script[^>]*src="https:\/\/cdnjs[^"]*"[^>]*><\/script>/g, "");

  return (
    <>
      <link rel="stylesheet" href="/styles.css" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"
        strategy="afterInteractive"
      />
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"
        strategy="afterInteractive"
      />
      <Script src="/script.js" strategy="afterInteractive" />
    </>
  );
}
