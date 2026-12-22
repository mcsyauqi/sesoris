import type { Metadata } from "next";
import Link from "next/link";
import { Home, ShoppingBag } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="page-band is-404">
      <div>
        <h1>
          404
        </h1>
        <h2>
          Page Not Found
        </h2>
        <p>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <Link
            href="/"
            className="btn btn-light"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              textDecoration: "none",
            }}
          >
            <Home style={{ width: "18px", height: "18px" }} />
            Back to Home
          </Link>
          <Link
            href="/shop"
            className="btn btn-ghost-light"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              textDecoration: "none",
            }}
          >
            <ShoppingBag style={{ width: "18px", height: "18px" }} />
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
}
