import { Dispatch, SetStateAction } from "react";
import TabsButton from "./TabsButton";

export interface TabButtonProps {
  id: string;
  title: string;
}

const TabsButtonGroup = (props: {
  button: TabButtonProps[];
  id: string;
  role: string;
  backgroundColor: string;
  borderColor: string;
  textColor: string;
  hoverColor: string;
  tabColor: string;
  tabActiveColor: string;
  activeId: string;
  setActiveId: Dispatch<SetStateAction<string>>;
}) => {
  return (
    <ul
      className="flex flex-wrap flex-col xs:flex-row -mb-px text-md font-medium text-center relative z-10 list-none ml-0"
      id={props.id}
      role={props.role}
    >
      {props.button.map((item) => (
        <TabsButton
          backgroundColor={props.backgroundColor}
          borderColor={props.borderColor}
          hoverColor={props.hoverColor}
          textColor={props.textColor}
          tabColor={props.tabColor}
          tabActiveColor={props.tabActiveColor}
          activeId={props.activeId}
          id={item.id}
          title={item.title}
          setActiveId={props.setActiveId}
          key={item.id}
        />
      ))}
    </ul>
  );
};

export default TabsButtonGroup;
