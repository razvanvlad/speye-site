"use client";

import { useEffect } from "react";

export default function KycAmlRedirect() {
  useEffect(() => {
    window.location.replace("/en/kyc-aml-policy/");
  }, []);

  return (
    <html lang="en">
      <head>
        <meta httpEquiv="refresh" content="0; url=/en/kyc-aml-policy/" />
      </head>
      <body className="bg-void text-foreground">
      </body>
    </html>
  );
}
