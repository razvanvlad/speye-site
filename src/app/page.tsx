"use client";

import { useEffect } from "react";

export default function RootRedirect() {
  useEffect(() => {
    window.location.replace("/en/");
  }, []);

  return (
    <html lang="en">
      <head>
        <meta httpEquiv="refresh" content="0; url=/en/" />
      </head>
      <body className="bg-void text-foreground">
        <p className="p-4">Redirecting to English...</p>
      </body>
    </html>
  );
}
