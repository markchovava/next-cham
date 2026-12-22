import Header from "@/_components/headers/Header";
import NewsListSection from "@/_components/sections/NewsListSection";
import { NEWSDATA } from "@/_data/NEWSDATA";


const data = NEWSDATA





export default function Page() {
  return (
    <>
      <Header />

      <NewsListSection data={data} />


    </>
  );
}
