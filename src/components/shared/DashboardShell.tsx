"use client";

import { usePathname } from "next/navigation";
import React from "react";
import Topbar from "@/components/shared/Topbar";
import Sidebar from "@/components/shared/Sidebar";
import Bottombar from "@/components/shared/Bottombar";

function isAuthRoute(pathname: string) {
  // Match the app routes you have under src/app/(auth)
  return (
    pathname === "/sign-in" ||
    pathname.startsWith("/sign-in/") ||
    pathname === "/sign-up" ||
    pathname.startsWith("/sign-up/") ||
    pathname === "/onboarding" ||
    pathname.startsWith("/onboarding/")
  );
}

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const auth = isAuthRoute(pathname);

  if (auth) {
    return <>{children}</>;
  }

  return (
    <>
      <Topbar />
      <main className="flex">
        <Sidebar />
        {children}
        <div className="right-sidebar" />
      </main>
      <Bottombar />
    </>
  );
}

