"use client";

import { useState } from "react";
import Image from "next/image";

interface FlyerComponentProps {
  imageUrl: string;
}

const FlyerComponent: React.FC<FlyerComponentProps> = ({ imageUrl }) => {
  const [tampilFlyer, setTampilFlyer] = useState<boolean>(true);
  const [isFlyerLoaded, setIsFlyerLoaded] = useState<boolean>(false);

  return (
    <>
      {tampilFlyer && (
        <div
          className={`${
            isFlyerLoaded
              ? "w-screen min-h-screen xl:h-screen"
              : "opacity-0 w-0 h-0"
          } z-20 fixed top-0 left-0 flex items-center justify-center bg-white p-8 bg-opacity-50 transition duration-300`}
        >
          <div className="flyer-container relative bg-white p-2 rounded-lg shadow-lg w-full md:w-3/4 md:h-fit xl:w-fit xl:h-full">
            <div className="absolute top-0 right-0 p-2 transform -translate-y-4 translate-x-4">
              <button
                className="text-white bg-red-600 rounded-full px-2 hover:bg-black transition duration-300"
                onClick={() => setTampilFlyer(false)}
              >
                X
              </button>
            </div>
            <Image
              src={imageUrl}
              alt="Flyer"
              width={0}
              height={0}
              sizes="100%"
              className={`h-full w-full transition duration-500 ${
                isFlyerLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={(e) => {
                setIsFlyerLoaded(true);
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default FlyerComponent;
