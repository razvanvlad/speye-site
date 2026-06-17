"use client";

import { useEffect } from "react";

export default function RefundRedirect() {
  useEffect(() => {
    window.location.replace("/en/refund-policy/");
  }, []);

  return (
    <html lang="en">
      <head>
        <meta httpEquiv="refresh" content="0; url=/en/refund-policy/" />
      </head>
      <body className="bg-void text-foreground">
      </body>
    </html>
  );
}
