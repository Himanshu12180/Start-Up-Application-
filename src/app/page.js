import Card from "@/component/Card";
import Compynames from "@/component/Compynames";
import Findjob from "@/component/Findjob";
import Footer from "@/component/Footer";
import Futers from "@/component/Futers";
import Hiro from "@/component/Hiro";
import Jobcatgory from "@/component/Jobcatgory";
import Title from "@/component/Title";



import Image from "next/image";

export default function Home() {
  const categories = [
    { title: "Design", jobs: 47, active: true },
    { title: "Marketing", jobs: 51 },
    { title: "Engineering", jobs: 89 },
    { title: "Mangement", jobs: 16 },
    { title: "Finance", jobs: 23 },
    { title: "Customer Support", jobs: 34 },
  ];
  return (
    <>
      <Hiro />
      <Compynames />
      <Title />
      <div className=' myjobcatagry bg-[#0c0e1a] flex items-start top-4 justify-center  px-4 h-[450px]  pt-10'>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl w-full">

          {categories.map((item, index) => (
            <Jobcatgory
              key={index}
              title={item.title}
              jobs={item.jobs}
              active={item.active}
            />
          ))}
        </div>
      </div>

      <Findjob />
      <Futers />
      <Card />
      <Footer />
    </>
  )
}
