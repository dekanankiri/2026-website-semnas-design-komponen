import { useWebsite } from "@/contexts/WebsiteContext";
import { isActiveLink } from "@/helpers/navigation.helper";
import { SubMenuType } from "@/interfaces/data.type";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";

interface MenuPopoverProps {
    subItem: SubMenuType;
    hoverColor: string;
    bgColor: string;
    textColor: string;
}

const MenuPopover = ({
    subItem,
    hoverColor,
    bgColor,
    textColor,
}: MenuPopoverProps) => {
    const { currentWebsite } = useWebsite();
    const router = useRouter();
    const [isHover, setHover] = useState(false);

    return (
        <div
            key={subItem.id}
            className={`group relative flex items-center gap-x-6 rounded-lg p-4 text-sm leading-6`}
            style={{
                backgroundColor: isHover
                    ? textColor
                    : isActiveLink(router.pathname, subItem.attributes.href)
                    ? hoverColor
                    : bgColor,
                color: isHover ? bgColor : textColor,
            }}
            onMouseOver={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
        >
            <div className="flex-auto">
                <Link
                    href={`${
                        currentWebsite?.attributes.is_main
                            ? subItem.attributes.href
                            : "/" +
                              currentWebsite?.attributes.tahun +
                              subItem.attributes.href
                    }`}
                    className="block font-bold text-base transition duration-300"
                    style={{ color: isHover ? bgColor : textColor }}
                >
                    {subItem.attributes.nama}
                    <span className="absolute inset-0" />
                </Link>
            </div>
        </div>
    );
};

export default MenuPopover;
