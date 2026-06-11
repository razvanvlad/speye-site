"use client";

import { useEffect } from "react";

export default function ModerationRedirect() {
  useEffect(() => {
    window.location.replace("/en/moderation/");
  }, []);

  return (
    <html lang="en">
      <head>
        <meta httpEquiv="refresh" content="0; url=/en/moderation/" />
      </head>
      <body className="bg-void text-foreground">
      </body>
    </html>
  );
}
