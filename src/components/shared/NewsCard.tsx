import Image from "next/image";
import City1 from "@/assets/City1.jpg";
import City3 from "@/assets/City3.jpg";
import Nature2 from "@/assets/Nature2.jpg";
import { Button } from "@/components/ui/button";
import Link from "next/link";


const NewsCard = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-8 mt-10">Latest News</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="border p-5 rounded-md shadow-md overflow-hidden">
          <Link href={"/"}>
            <Image
              src={City1}
              alt="City 1"
              className="rounded-sm mb-4 md:h-56 hover:scale-105 cursor-pointer transform transition-all duration-200"
            />
          </Link>
          <h1 className="font-semibold mb-2">
            What to expect from united natural foods inc UNFI Q4 2024 earni
          </h1>
          <p className="text-gray-700 mb-5">
            {`Prices of potatoes have begun to rise after months, adding slight
          pressure on consumers struggling with high inflation but also bringing
          relief to farmers reeling from losses.`.substring(0, 85)}
            ...
          </p>
          <Button variant="default" className="cursor-pointer">
            Read More
          </Button>
        </div>
        <div className="border p-5 rounded-md shadow-md overflow-hidden">
          <Link href={"/"}>
            <Image
              src={City3}
              alt="City 3"
              className="rounded-sm mb-4 md:h-56 hover:scale-105 cursor-pointer transform transition-all duration-200"
            />
          </Link>
          <h1 className="font-semibold mb-2">
            South korea monitors son heung-mins injury begore world cup qual
          </h1>
          <p className="text-gray-700 mb-5">
            {`Prices of potatoes have begun to rise after months, adding slight
          pressure on consumers struggling with high inflation but also bringing
          relief to farmers reeling from losses.`.substring(0, 85)}
            ...
          </p>
          <Button variant="default" className="cursor-pointer">
            Read More
          </Button>
        </div>
        <div className="border p-5 rounded-md shadow-md overflow-hidden">
          <Link href={"/"}>
            <Image
              src={Nature2}
              alt="Nature"
              className="rounded-sm mb-4 md:h-56 hover:scale-105 cursor-pointer transform transition-all duration-200"
            />
          </Link>
          <h1 className="font-semibold mb-2">
            Understanding JavaScript Closures in Depth Understanding JavaScript
            Closures in Depth
          </h1>
          <p className="text-gray-700 mb-5">
            {`Prices of potatoes have begun to rise after months, adding slight
          pressure on consumers struggling with high inflation but also bringing
          relief to farmers reeling from losses.`.substring(0, 85)}
            ...
          </p>
          <Button variant="default" className="cursor-pointer">
            Read More
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
