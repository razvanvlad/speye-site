"use client";

import { useEffect } from "react";

export default function GuidelinesRedirect() {
  useEffect(() => {
    window.location.replace("/en/community-guidelines/");
  }, []);

  return (
    <html lang="en">
      <head>
        <meta httpEquiv="refresh" content="0; url=/en/community-guidelines/" />
      </head>
      <body className="bg-void text-foreground">
      </body>
    </html>
  );
}
