import React from "react";

interface FooterItem {
  icon: string;
  href: string;
  text: string;
}

interface Props {
  items: FooterItem[];
  bgColor: string;
  iconColor: string;
  textColor?: string;
}

const FooterList: React.FC<Props> = ({ items, bgColor, iconColor, textColor }) => {
  return (
    <ol className="list-none space-y-2 mt-3">
      {items.map((item, index) => (
        <li key={index}>
          <a
            href={item.href}
            className="flex flex-row items-center gap-3 group"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div
              className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full p-1.5 transition duration-200"
              style={{ backgroundColor: bgColor }}
            >
              <img src={item.icon} alt={item.text} className="w-full h-full object-contain" />
            </div>
            <span
              className="text-sm leading-snug opacity-80 group-hover:opacity-100 group-hover:underline underline-offset-4 transition duration-200"
              style={{ color: textColor }}
            >
              {item.text}
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
};

export default FooterList;
