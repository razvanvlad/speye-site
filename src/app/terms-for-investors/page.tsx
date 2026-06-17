"use client";

import { useEffect } from "react";

export default function TermsRedirect() {
  useEffect(() => {
    window.location.replace("/en/terms-for-investors/");
  }, []);

  return (
    <html lang="en">
      <head>
        <meta httpEquiv="refresh" content="0; url=/en/terms-for-investors/" />
      </head>
      <body className="bg-void text-foreground">
      </body>
    </html>
  );
}
