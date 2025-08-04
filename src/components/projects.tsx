import Image from "next/image";

// Import your images
import mm from "../../public/mm.png";
import mm2 from "../../public/mm2.png";
import sn from "../../public/sn.png";
import sn2 from "../../public/sn2.png";

export default function Projects() {
  return (
    <div
      id="projects"
      className="p-4 flex flex-col justify-center items-center bg-gray-300 gap-y-8 pt-16"
    >
      <div className="text-xl sm:text-2xl text-black font-semibold border-4 border-black p-2">
        Featured
      </div>

      <div className="flex flex-col gap-y-6 items-center text-black">

        {/* 1st Box - Hackathon Winner */}
        <div className="flex flex-col items-center border border-gray-600 py-4 px-6 rounded-xl gap-y-4 w-fit max-w-full">
          <div className="font-bold text-xl">Hackathon Winner</div>
          <div className="flex gap-x-4 flex-wrap justify-center">
            <Image src={mm} alt="Hackathon Image 1" width={120} height={120} />
            <Image src={mm2} alt="Hackathon Image 2" width={120} height={120} />
          </div>
        </div>

        {/* 2nd Box - ServiceNow Certified */}
        <div className="flex flex-col items-center border border-gray-600 py-4 px-6 rounded-xl gap-y-4 w-fit max-w-full">
          <div className="font-bold text-xl">ServiceNow Certified</div>
          <div className="flex gap-x-4 flex-wrap justify-center">
            <Image src={sn} alt="ServiceNow Image 1" width={120} height={120} />
            <Image src={sn2} alt="ServiceNow Image 2" width={120} height={120} />
          </div>
        </div>

      </div>
    </div>
  );
}

