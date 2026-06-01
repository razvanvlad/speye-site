"use client";

import { useEffect } from "react";

export default function InvestRedirect() {
  useEffect(() => {
    window.location.replace("/en/invest/");
  }, []);

  return (
    <html lang="en">
      <head>
        <meta httpEquiv="refresh" content="0; url=/en/invest/" />
      </head>
      <body className="bg-void text-foreground">
      </body>
    </html>
  );
}
