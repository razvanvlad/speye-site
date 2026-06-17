"use client";

import { useEffect } from "react";

export default function ModerationRedirect() {
  useEffect(() => {
    window.location.replace("/en/content-moderation-policy/");
  }, []);

  return (
    <html lang="en">
      <head>
        <meta httpEquiv="refresh" content="0; url=/en/content-moderation-policy/" />
      </head>
      <body className="bg-void text-foreground">
      </body>
    </html>
  );
}
