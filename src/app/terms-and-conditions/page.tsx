"use client";

import { useEffect } from "react";

export default function TosRedirect() {
  useEffect(() => {
    window.location.replace("/en/terms-and-conditions/");
  }, []);

  return (
    <html lang="en">
      <head>
        <meta httpEquiv="refresh" content="0; url=/en/terms-and-conditions/" />
      </head>
      <body className="bg-void text-foreground">
      </body>
    </html>
  );
}