"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { Sidebar } from "@/components/dashboard/Sidebar";
import { MobileSidebar } from "@/components/dashboard/MobileSidebar";
import { Menu } from "lucide-react";
import { useSession } from "next-auth/react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { data: session, status } = useSession(); // Using useSession to check for active session
  const [toggle, setToggle] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // If the user is already authenticated, redirect to the requested path
  useEffect(() => {
    if (router.isReady) {
      if (status === "authenticated") {
        const requestedPath =
          router.asPath === "/signin" ? "/dashboard" : router.asPath;
        router.push(requestedPath);
      } else {
        router.push("/signin");
      }
    }
  }, [status, router.isReady, router.asPath, router]);

  // Prevent rendering until client-side hydration
  if (!isClient) {
    return null;
  }

  return (
    <>
      {status === "authenticated" && (
        <>
          <div className="flex min-h-screen">
            <div className="fixed ">
              <Menu
                className="sm:hidden left-3 top-7 relative  cursor-pointer  text-gray-700"
                onClick={() => setToggle(!toggle)}
              />
            </div>
            <Sidebar />
            {toggle && <MobileSidebar toggle={toggle} setToggle={setToggle} />}
            <main className="flex-1 p-8">{children}</main>
          </div>
        </>
      )}
    </>
  );
}
