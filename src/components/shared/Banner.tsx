import React from "react";
import { Button } from "../ui/button";
import Image from "next/image";
import bannerImage from "@/assets/Animal3.jpg"


const Banner = () => {
  return (
    <div className="bg-slate-100 dark:bg-gray-800 dark:text-white">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 px-4 py-8 lg:px-8">
        <div >
            <Image src={bannerImage} alt="Banner Image"/>
        </div>
        <div className="space-y-4 flex flex-col">
          <h4 className="text-sm font-medium text-gray-500">Technology</h4>
          <h2 className="text-3xl font-bold">
            OpenAI is growing fast and burning through piles of money
          </h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid,
            iusto. Nesciunt magni labore eaque consequuntur asperiores quo et
            debitis cupiditate vel natus nihil, ipsa possimus suscipit
            reprehenderit! Ea, asperiores at!
            <br/><br/>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid,
            iusto. Nesciunt magni labore eaque consequuntur asperiores quo et
            debitis cupiditate vel natus nihil, ipsa possimus suscipit
            reprehenderit! Ea, asperiores at!
          </p>
          <Button variant="default">Read More</Button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
