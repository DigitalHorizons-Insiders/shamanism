"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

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
  const pathname = usePathname();
  const { status } = useSession(); // Using useSession to check for active session
  const [toggle, setToggle] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/signin");
    }
  }, [status, pathname, router]);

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
            <main className="flex-1 ">{children}</main>
          </div>
        </>
      )}
    </>
  );
}
