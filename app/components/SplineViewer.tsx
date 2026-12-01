"use client";

import React from "react";

// Declare spline-viewer as a valid custom element for TypeScript
declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "spline-viewer": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          url?: string;
          hint?: string;
          logo?: string;
          "loading-reveal"?: string;
          background?: string;
        },
        HTMLElement
      >;
    }
  }
}

interface SplineViewerProps {
  url: string;
  hint?: string;
  logo?: string;
  loadingReveal?: string;
}

export default function SplineViewer({ url, hint = "false", logo = "false", loadingReveal = "auto" }: SplineViewerProps) {
  return (
    <spline-viewer
      url={url}
      hint={hint}
      logo={logo}
      loading-reveal={loadingReveal}
    />
  );
}
