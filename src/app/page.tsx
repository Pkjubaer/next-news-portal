import Banner from "@/components/shared/Banner";
import NewsLetter from "@/components/shared/NewsLetter";
import NewsCard from "@/components/shared/NewsCard";


export default function Home() {
  return (
    <div className="py-12">
      <Banner/>
      <NewsCard/>
      <NewsLetter/>
    </div>
  );
}
