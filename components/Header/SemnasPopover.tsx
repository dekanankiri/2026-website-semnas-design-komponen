import { SubMenuType } from "@/interfaces/data.type";
import { Popover } from "@headlessui/react";
import { SparklesIcon } from "@heroicons/react/24/outline";
import React, { useState } from "react";

interface SemnasPopoverProps {
    bgColor: string;
    textColor: string;
    highlight: string;
    item: SubMenuType;
}

const SemnasPopover = ({
    bgColor,
    item,
    textColor,
    highlight,
}: SemnasPopoverProps) => {
    const [isHover, setHover] = useState(false);
    return (
        <div
            key={item.id}
            className="group relative flex items-center gap-x-6 rounded-lg p-4 text-sm leading-6 max-h-60 cursor-pointer"
            style={{ backgroundColor: isHover ? textColor : bgColor }}
            onMouseOver={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
        >
            <div
                className="flex h-11 w-11 flex-none items-center justify-center rounded-lg transition duration-300"
                style={{ backgroundColor: isHover ? bgColor : textColor }}
            >
                <SparklesIcon
                    className="h-6 w-6 group-hover:text-base"
                    style={{ color: isHover ? textColor : bgColor }}
                    aria-hidden="true"
                />
            </div>
            <div
                className="flex-auto"
                style={{ color: isHover ? bgColor : textColor }}
            >
                <a
                    href={
                        !item.attributes.is_active
                            ? `https://semnas.stis.ac.id${item.attributes.href}`
                            : item.attributes.href
                    }
                    className="block font-bold text-base transition duration-300"
                    target={"_blank"}
                    style={{ color: isHover ? bgColor : textColor }}
                >
                    {item.attributes.nama}
                    <span className="absolute inset-0" />
                </a>
                <div
                    className="mt-1"
                    style={{ color: highlight }}
                    dangerouslySetInnerHTML={{
                        __html: item.attributes.description!,
                    }}
                ></div>
            </div>
        </div>
    );
};

export default SemnasPopover;
