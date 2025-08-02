import Link from "next/link";
import React from "react";

const testlayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="py-12 dark:bg-gray-900 dark:text-white">
      <h1 className="text-2xl font-bold mb-8">Layout Test Page</h1>
      <nav className="space-x-4 mb-4">
        <Link href="/test/sports" className="hover:underline">
          Sports
        </Link>
        <Link href="/test/entertainment" className="hover:underline">
          Entertainment
        </Link>
        <Link href="/test/health" className="hover:underline">
          Health
        </Link>
        <Link href="/test/technology" className="hover:underline">
          Technology
        </Link>
      </nav>
      <div className="flex justify-between ">
            <div className="md:w-4/5 h-96 bg-gray-200 flex justify-center items-center px-5 dark:bg-gray-800 dark:text-white">
                {children}
            </div>
            <div className="bg-amber-200 h-96 md:w-1/5 flex justify-center items-center px-5 dark:bg-gray-700 dark:text-white">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus neque possimus voluptatibus rem explicabo delectus voluptates cupiditate consectetur quaerat quibusdam voluptate, pariatur laudantium dolores nam quidem, exercitationem quisquam! Commodi, reiciendis?
            </div>
        </div>
    </div>
  );
};

export default testlayout;
