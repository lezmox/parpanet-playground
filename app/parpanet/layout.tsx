import type { Metadata } from "next";
import Navbar from "@/components/navbar";

export const metadata: Metadata = {
  title: {
    default: "Parpanet Playground",
    template: "%s – Parpanet Playground",
  },
  description: "Pelit, linkit, junat, kelit",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
