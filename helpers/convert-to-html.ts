import { StrapiTextBlock, StrapiTextBlockItem } from "@/interfaces";

export const convertToHtml = (blocks: StrapiTextBlock[], color = "#ffffff"): string => {
  const parseChildren = (
    children: StrapiTextBlockItem[],
    indentLevel = 0
  ): string => {
    return children
      .map((child) => {
        let content = "";

        if (child.type === "text") {
          let text = child.text || "";
          if (child.bold) text = `<b>${text}</b>`;
          if (child.italic) text = `<i>${text}</i>`;
          content = text;
        } else if (child.type === "link" && child.children) {
          const linkText = child.children
            .map((linkChild) => linkChild.text)
            .join("");
          return `<a href="${child.url}" style="color: ${color};">${linkText}</a>`;
        } else if (child.type === "list" && child.children) {
          const listType = child.format === "ordered" ? "ol" : "ul";
          content = `<${listType} style="list-style-type: lower-alpha; padding-left: 1rem">${parseChildren(
            child.children,
            indentLevel + 1
          )}</${listType}>`;
        } else if (child.type === "list-item" && child.children) {
          content = `<li class="${
            indentLevel == 0 ? "md:text-lg" : "text-sm md:text-base"
          }" style="${
            child.children[0].text == "Anggota:" && "margin-top: 2rem;"
          }">${parseChildren(child.children, indentLevel)}</li>`;
        }

        return content;
      })
      .join("");
  };

  return blocks
    .map((block) => {
      if (block.type === "paragraph") {
        return `${parseChildren(block.children!)}`;
      } else if (block.type === "list") {
        const listType = block.format === "ordered" ? "ol" : "ul";
        return `<${listType} style="list-style-type: ${
          listType == "ol" ? "decimal" : "disc"
        }; padding-left: 1rem;">${parseChildren(
          block.children!,
          block.indentLevel
        )}</${listType}>`;
      } 
      return "";
    })
    .join("<br/>");
};
