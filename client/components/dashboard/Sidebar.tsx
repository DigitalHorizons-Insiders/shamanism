"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BookOpen, LayoutDashboard, Users, FileText, Star } from "lucide-react";
import { signOut } from "next-auth/react";

export function Sidebar() {
  const [isExpanded, setIsExpanded] = useState(false);
  const toggleVisibility = () => {
    setIsExpanded(!isExpanded);
  };
  return (
    <div className="w-64 border-r hidden sm:block font-montserrat bg-[#1A1A1D] z-10 text-gray-500 ">
      <div className="flex flex-col h-full">
        <div className="p-6">
          <h2 className="text-lg text-white font-semibold">Admin Dashboard</h2>
        </div>
        <ScrollArea className="flex-1 px-3">
          <div className="space-y-2">
            <Button
              variant="ghost"
              className="w-full hover:bg-white hover:bg-opacity-10 hover:text-white justify-start"
              asChild
            >
              <Link href="/dashboard">
                <LayoutDashboard className="mr-2  h-4 w-4" />
                Dashboard
              </Link>
            </Button>
            <Button
              variant="ghost"
              className="w-full hover:bg-white hover:bg-opacity-10 hover:text-white  justify-start"
              asChild
            >
              <Link href="/dashboard/magazines">
                <BookOpen className="mr-2 h-4 w-4" />
                Magazines
              </Link>
            </Button>

            <Button
              variant="ghost"
              className="w-full hover:bg-white hover:bg-opacity-10 hover:text-white  justify-start"
              asChild
            >
              <Link href="/dashboard/ask">
                <BookOpen className="mr-2 h-4 w-4" />
                Qnas
              </Link>
            </Button>


            <Button
              variant="ghost"
              className="w-full hover:bg-white hover:bg-opacity-10 hover:text-white  justify-start"
              asChild
            >
              <Link href="/dashboard/addWhatsHot">
                <BookOpen className="mr-2 h-4 w-4" />
                Hot
              </Link>
            </Button>

            <Button
              variant="ghost"
              className="w-full hover:bg-white hover:bg-opacity-10 hover:text-white  justify-start"
              asChild
            >
              <Link href="/dashboard/editWhatshot">
                <BookOpen className="mr-2 h-4 w-4" />
                Manage Hot
              </Link>
            </Button>

            <Button
              variant="ghost"
              className="w-full hover:bg-white hover:bg-opacity-10 hover:text-white  justify-start"
              asChild
            >
              <Link href="/dashboard/editor">
                <BookOpen className="mr-2 h-4 w-4" />
                Editor
              </Link>
            </Button>
            <Button
                variant="ghost"
                className="w-full hover:bg-white hover:bg-opacity-10 hover:text-white mt-2 justify-start"
                asChild
              >
                <Link href="/dashboard/viewRelease">
                  <BookOpen className="mr-2 h-4 w-4" />
                  View Release
                </Link>
              </Button>
            <Button
              variant="ghost"
              className="w-full hover:bg-white hover:bg-opacity-10 hover:text-white  justify-start"
              asChild
            >
              <Link href="/dashboard/astrology">
                < Star className="mr-2 h-4 w-4" />
                Astrology
              </Link>
            </Button>
            <div>
              <Button
                variant="ghost"
                className="w-full hover:bg-white hover:bg-opacity-10 hover:text-white justify-start"
                asChild
                onClick={toggleVisibility}

              >
                <a>
                  <Star className="mr-2 h-4 w-4" />
                  Retreats
                </a>
              </Button>

            

              {isExpanded && <div className="w-full flex flex-col p-2">
                <Link
                  href="/dashboard/addRetreat"
                  className="block w-full pl-10 pr-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-700 rounded-md"
                >
                  Create Retreat
                </Link>
                <Link
                  href="/dashboard/updateRetreat"
                  className="block w-full pl-10 pr-4 py-2 mt-2 text-sm text-gray-400 hover:text-white hover:bg-gray-700 rounded-md"
                >
                  Manage Retreats
                </Link>

              </div>}

            </div>


            {/* <Button variant="ghost" className="w-full hover:bg-white hover:bg-opacity-10 hover:text-white  justify-start" asChild>
              <Link href="/dashboard/users">
                <Users className="mr-2 h-4 w-4" />
                Users
              </Link>
            </Button> */}

            <Button
              variant="ghost"
              className="w-full hover:bg-white hover:bg-opacity-10 hover:text-white justify-start"
              asChild
            >
              <Link href="/dashboard/getarticles">
                <FileText className="mr-2  h-4 w-4" />
                Articles
              </Link>
            </Button>
            <Button
              variant="ghost"
              className="w-full hover:bg-white hover:bg-opacity-10 hover:text-white  justify-start"
              asChild
            >
              <Link href="/dashboard/subscribers">
                <Users className="mr-2 h-4 w-4" />
                Subscribers
              </Link>
            </Button>
            <Button
              variant="ghost"
              className="w-full hover:bg-white hover:bg-opacity-10 hover:text-white  justify-start"
              asChild
            >
              <Link href="/dashboard/bulkEmail">
                <Users className="mr-2 h-4 w-4" />
                BulkEmail
              </Link>
            </Button>
          </div>
        </ScrollArea>
        <div className="p-4">
          <Button
            onClick={() => {
              signOut();
            }}
            variant="ghost"
            className="w-full justify-start hover:bg-[#1A1A1D] hover:text-white"
          >
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
}
