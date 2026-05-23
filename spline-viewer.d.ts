import { DetailedHTMLProps, HTMLAttributes } from "react";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "spline-viewer": DetailedHTMLProps<
        HTMLAttributes<HTMLElement> & {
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
