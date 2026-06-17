"use client";

import { useEffect } from "react";

export default function PrivacyRedirect() {
  useEffect(() => {
    window.location.replace("/en/privacy-policy/");
  }, []);

  return (
    <html lang="en">
      <head>
        <meta httpEquiv="refresh" content="0; url=/en/privacy-policy/" />
      </head>
      <body className="bg-void text-foreground">
      </body>
    </html>
  );
}
