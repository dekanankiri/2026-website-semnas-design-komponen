import { useWebsite } from "@/contexts/WebsiteContext";
import React, { FC, useState, useEffect } from "react";
import Layout from "../Layout";
import FaqItem from "../Faq/FaqItem";
import Globe from "../Globe/Globe";
import Square from "../Square";
import MixRoundSquare from "../Rounds/MixRoundSquare";
import { FaqItemContent } from "@/interfaces/faq-interface";
import { FaqProps } from "@/interfaces/page-interface";

type FaqComponentProps = Pick<FaqProps, "faqData">;

const Faq: FC<FaqComponentProps> = ({ faqData }) => {
  const { currentWebsite } = useWebsite();

  // Pre-process data only once on initial render if available
  const initialAccordions = React.useMemo(() => {
    if (faqData?.data?.[0]?.attributes?.faq) {
      return faqData.data[0].attributes.faq.map((item) => ({
        key: item.id,
        title: item.question,
        data: item.answer,
        isOpen: false,
      }));
    }
    return [];
  }, [faqData]);

  const [accordions, setAccordions] = useState(initialAccordions);
  const [isLoading, setIsLoading] = useState(
    !initialAccordions.length && !!faqData
  );

  // Backup effect to handle if data comes in after initial render
  useEffect(() => {
    if (!accordions.length && faqData?.data?.[0]?.attributes?.faq) {
      const faqItems = faqData.data[0].attributes.faq;
      const formattedAccordions = faqItems.map((item) => ({
        key: item.id,
        title: item.question,
        data: item.answer,
        isOpen: false,
      }));

      setAccordions(formattedAccordions);
    }

    // Short timeout to hide loading state smoothly
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 100);

    return () => clearTimeout(timer);
  }, [faqData, accordions.length]);

  const toggleAccordion = (accordionkey: number) => {
    setAccordions((prevAccordions) =>
      prevAccordions.map((accord) => ({
        ...accord,
        isOpen: accord.key === accordionkey ? !accord.isOpen : false,
      }))
    );
  };

  if (!currentWebsite) return null;

  // Prepare all the decorative elements in advance
  const decorativeElements = (
    <>
      <div className="absolute z-0 w-[80vw] max-w-[600px] -top-32 -right-32 md:-top-80 md:-right-80">
        <Globe />
      </div>
      <div className="absolute bottom-10 -left-10 w-36 md:w-48">
        <Square />
      </div>
      <div className="absolute bottom-10 -right-10 w-36 md:w-48">
        <Square />
      </div>
      <div className="absolute top-0 left-0 xl:top-24">
        <MixRoundSquare />
      </div>
    </>
  );

  return (
    <Layout
      title="FAQ"
      bgColor={
        currentWebsite.attributes.palet_warna.data.attributes.background_color
      }
      textColor={
        currentWebsite.attributes.palet_warna.data.attributes.text_color
      }
      hoverColor={
        currentWebsite.attributes.palet_warna.data.attributes.highlight_color
      }
      borderColor={
        currentWebsite.attributes.palet_warna.data.attributes.border_color
      }
    >
      <div className="relative overflow-hidden min-h-[70vh]">
        {decorativeElements}

        <div className="relative z-10 grid w-11/12 grid-cols-1 gap-5 p-5 py-4 mx-auto md:w-8/12">
          <h1 className="text-2xl font-extrabold text-center uppercase md:text-4xl">
            Frequently Asked{" "}
            <span
              className="block"
              style={{
                color:
                  currentWebsite.attributes.palet_warna.data.attributes
                    .highlight_color,
              }}
            >
              question
            </span>
          </h1>
        </div>

        <div className="relative z-10 w-11/12 py-4 mx-auto md:w-8/12 xl:px-5 md:px-2">
          <div className="grid justify-between grid-cols-1 gap-5">
            <div className="p-3 mx-2 sm:p-2 sm:mx-1">
              {isLoading ? (
                <div className="py-8 text-center">Memuat data...</div>
              ) : accordions.length === 0 ? (
                <div className="py-8 text-center">Belum ada data FAQ</div>
              ) : (
                accordions.map((accordion) => (
                  <FaqItem
                    key={accordion.key}
                    title={accordion.title}
                    data={accordion.data}
                    isOpen={accordion.isOpen}
                    toggleAccordion={() => toggleAccordion(accordion.key)}
                    bgColor={
                      currentWebsite.attributes.palet_warna.data.attributes
                        .background_color
                    }
                    borderColor={
                      currentWebsite.attributes.palet_warna.data.attributes
                        .border_color
                    }
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Faq;
