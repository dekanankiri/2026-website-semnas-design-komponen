import { Dispatch, SetStateAction, useState } from "react";
import { TabButtonProps } from "./TabsButtonGroup";

const TabsButton = (props: {
  id: string;
  title: string;
  backgroundColor: string;
  borderColor: string;
  textColor: string;
  hoverColor: string;
  activeId: string;
  tabColor: string;
  tabActiveColor: string;
  setActiveId: Dispatch<SetStateAction<string>>;
}) => {
  return (
    <li className="mr-2 w-full md:w-auto" role="presentation">
      <button
        className={
          "block p-2 md:p-4 w-full border font-semibold border-collapse rounded-t-lg transition duration-300"
        }
        style={{
          borderColor: props.borderColor,
          color:
            props.activeId == props.id ? props.backgroundColor : props.textColor,
          backgroundColor:
            props.activeId == props.id ? props.hoverColor : props.backgroundColor,
        }}
        id={props.id}
        type="button"
        role="tab"
        aria-label={props.id}
        aria-selected="false"
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = props.hoverColor;
          e.currentTarget.style.color = props.backgroundColor;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor =
            props.activeId == props.id ? props.hoverColor : props.backgroundColor;
          e.currentTarget.style.color =
            props.activeId == props.id ? props.backgroundColor : props.textColor;
        }}
        onClick={() => props.setActiveId(props.id)}
      >
        {props.title}
      </button>
    </li>
  );
};

export default TabsButton;
