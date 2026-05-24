import type { Metadata } from "next";
import NotFoundClient from "./not-found-client";

export const metadata: Metadata = {
  title: "404 — ATOL",
  description: "Kaybolmuş gibi mi hissediyorsun? Biz de."
};

export default function NotFound() {
  return <NotFoundClient />;
}
