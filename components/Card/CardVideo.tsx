import { Carousel } from "flowbite-react";
import { Video } from "@/interfaces/dokumentasi-interface";
import { useWebsite } from "@/contexts/WebsiteContext";
import { useEffect, useState } from "react";
import ReactPlayer from "react-player";

interface CardVideoProps {
  video: Video[];
}

export default function CardVideo({ video }: CardVideoProps) {
  // const [isMounted, setIsMounted] = useState(false);
  // const iframeRef = useRef(null);

  // const handleIframeLoad = () => {
  //   setIsMounted(true);
  // };
  const { currentWebsite } = useWebsite();
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const [transformStyle, setTransformStyle] = useState("translateX(0%)");

  useEffect(() => {
    const newTransform = `translateX(${
      current === 0 ? 0 : -100 / (current + 1)
    }%)`;
    setTransformStyle(newTransform);
  }, [current]);

  return (
    <div className="mt-12 mx-4 relative mb-12 md:mx-auto md:w-[581.33px] xl:w-[896px]">
      <Carousel
        onSlideChange={(index) => {
          setCurrent(index);
        }}
        slide={!isPlaying}
        slideInterval={5000}
        className="h-[48vw] sm:h-80 lg:h-96 xl:h-[30.8rem] md:mt-8 items-center px-2.5"
      >
        {video.map((item) => (
          <div className="w-full h-full" key={item.id}>
            <ReactPlayer
              url={item.link}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              controls={true}
              width={"100%"}
              height={"100%"}
            />
          </div>
        ))}
      </Carousel>
      <div className="overflow-x-hidden mt-4">
        <div
          className="flex transition-all duration-500"
          style={{
            width: 100 * video.length + "%",
            transform: transformStyle,
          }}
        >
          {video.map((item) => (
            <div className="w-full">
              <p
                className={`text-center font-bold md:text-lg p-2 rounded-lg`}
                style={{
                  backgroundColor:
                    currentWebsite?.attributes.palet_warna.data.attributes
                      .highlight_color,
                  color:
                    currentWebsite?.attributes.palet_warna.data.attributes
                      .text_color,
                }}
              >
                {item.judul}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
