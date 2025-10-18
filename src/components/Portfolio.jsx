import React from "react";
import picture1 from "../../public/pradip1.jpg";
import picture2 from "../../public/pradip2.jpg";
import picture3 from "../../public/pradip3.jpg";

function Portfolio() {
  const cardItem = [
    {
      id: 1,
      logo: picture1,
      name: "Bride Video",
    },
    {
      id: 2,
      logo: picture2,
      name: "Birthday Video",
    },
    {
      id: 3,
      logo: picture3,
      name: "Ringceremony Video",
    },
    {
      id: 3,
      logo: picture3,
      name: "Ringceremony Video",
    },
    {
      id: 3,
      logo: picture3,
      name: "Ringceremony Video",
    },
    {
      id: 3,
      logo: picture3,
      name: "Ringceremony Video",
    },
  ];
  return (
    <>
      <div
        name="Work"
        className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-20"
      >
        <div>
          <h1 className="text-3xl font-bold mb-5">portfolio</h1>
          <span className="underline font-semibold">featured Project:</span>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 my-5">
            {cardItem.map(({ id, logo, name }) => (
              <div
                className="md:w-[300px] md:h-[300px] border-[2px] rounded-lg shadow-lg p-1 cursor-pointer hover:scale-110 duration-300"
                key={id}
              >
                <img src={logo} alt="" />
                <div>
                  <div className="px-2 font-bold test-xl mb-2">{name}</div>
                  <p className="px-2 text-gray-700">thatis very imidhhhsi</p>
                </div>
                {/* button */}
                <div className="px-6 py-4 space-x-3 justify-around">
                  <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded">
                    video
                  </button>
                  <button className="bg-green-500 hover:bg-green-700 text-white font-bold px-4 py-2 rounded">
                    source Link
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Portfolio;
