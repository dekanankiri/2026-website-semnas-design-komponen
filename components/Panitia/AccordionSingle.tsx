import { useEffect } from "react";
import { Accordion } from "flowbite";
import type {
  AccordionOptions,
  AccordionItem,
  AccordionInterface,
} from "flowbite";
import { SeksiComponent } from "@/interfaces/panitia-interface";
import { convertToHtml } from "../../helpers/convert-to-html";

export default function AccordionSingle(props: {
  resps: SeksiComponent[];
  backgroundColor: string;
  buttonColor: string;
  borderColor: string;
  textColor: string;
}) {
  function clickHandler(event: React.MouseEvent<HTMLDivElement>) {
    event.currentTarget.querySelector("svg")?.classList.toggle("rotate-180");
  }

  useEffect(() => {
    const accordionItems: AccordionItem[] = props.resps?.map((resp) => {
      let trigger = `#accordion-color-heading-${
        resp.__component.split(".")[1]
      }-${resp.id}`;
      let target = `#accordion-color-body-${resp.__component.split(".")[1]}-${
        resp.id
      }`;
      return {
        id: `accordion-color-heading-${resp.__component.split(".")[1]}-${
          resp.id
        }`,
        triggerEl: document.querySelector(trigger)!,
        targetEl: document.querySelector(target)!,
        active: true,
      };
    });

    // options with default values
    const options: AccordionOptions = {
      alwaysOpen: true,
      activeClasses: "text-white",
      inactiveClasses: "text-white",
    };

    /*
     * accordionItems: array of accordion item objects
     * options: optional
     */
    const accordion: AccordionInterface = new Accordion(
      accordionItems,
      options,
    );

    // open accordion item based on id
  }, []);

  return (
    <div
      id={`accordion-color`}
      data-accordion="open"
      data-active-classes="font-bold"
      data-active-style={`color: ${props.textColor}; background-color: ${props.backgroundColor}; border-color: ${props.borderColor}`}
      className="my-2"
    >
      {props.resps?.map((resp) => {
        const componentName = resp.__component.split(".")[1];
        const seksiName =
          componentName != "seksi-lain"
            ? componentName.replaceAll("-", " ")
            : resp.nama_seksi;
        const koordinatorHtml =
          resp.koordinator && convertToHtml(resp.koordinator, props.textColor);
        const memberHtml =
          resp.anggota && convertToHtml(resp.anggota, props.textColor);
        const nameHtml = resp.nama && convertToHtml(resp.nama, props.textColor);
        return (
          <div key={resp.id} onClick={clickHandler}>
            <h2
              id={`accordion-color-heading-${resp.__component.split(".")[1]}-${
                resp.id
              }`}
            >
              <button
                type="button"
                style={{
                  backgroundColor: props.buttonColor,
                  color: props.textColor,
                }}
                className="flex items-center justify-between w-full px-5 py-2 text-left 
            font-bold border border-x-0 border-y-2"
                data-accordion-target={`#accordion-color-body-${
                  resp.__component.split(".")[1]
                }-${resp.id}`}
                aria-expanded="true"
                aria-controls={`accordion-color-body-${
                  resp.__component.split(".")[1]
                }-${resp.id}`}
              >
                <span className="capitalize">{seksiName}</span>
                <svg
                  className="w-6 h-6 shrink-0 rotate-180"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </button>
            </h2>
            <div
              id={`accordion-color-body-${resp.__component.split(".")[1]}-${
                resp.id
              }`}
              className="hidden"
              aria-labelledby={`accordion-color-heading-${
                resp.__component.split(".")[1]
              }-${resp.id}`}
            >
              <div
                className="px-5 text-sm md:text-base py-2 font-light border"
                style={{ color: props.textColor }}
              >
                {koordinatorHtml && (
                  <div className="text-sm md:text-base lg:text-lg">
                    <div className="font-semibold">Koordinator:</div>
                    <div
                      className="ml-2"
                      dangerouslySetInnerHTML={{ __html: koordinatorHtml }}
                    ></div>
                  </div>
                )}
                {memberHtml && (
                  <div className="text-sm md:text-base lg:text-lg mt-2">
                    <div className="font-semibold">Anggota:</div>
                    <div
                      className="ml-2"
                      dangerouslySetInnerHTML={{ __html: memberHtml }}
                    ></div>
                  </div>
                )}
                {nameHtml && (
                  <div
                    className="text-sm md:text-base lg:text-lg"
                    dangerouslySetInnerHTML={{ __html: nameHtml }}
                  ></div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
