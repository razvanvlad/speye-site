"use client";

import { useEffect } from "react";

export default function CreatorPolicyRedirect() {
  useEffect(() => {
    window.location.replace("/en/creator-monetization-policy/");
  }, []);

  return (
    <html lang="en">
      <head>
        <meta httpEquiv="refresh" content="0; url=/en/creator-monetization-policy/" />
      </head>
      <body className="bg-void text-foreground">
      </body>
    </html>
  );
}
