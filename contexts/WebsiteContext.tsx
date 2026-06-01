// context/WebsiteContext.tsx
import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { NavItemType, Website } from "@/interfaces/data.type";

interface WebsiteContextType {
  currentWebsite: Website | null;
  navData: NavItemType[] | null;
  setWebsiteData: (website: Website, navData: NavItemType[]) => void;
}

const WebsiteContext = createContext<WebsiteContextType | undefined>(undefined);

interface WebsiteProviderProps {
  children: ReactNode;
}

export const WebsiteProvider: React.FC<WebsiteProviderProps> = ({
  children,
}) => {
  const [currentWebsite, setCurrentWebsite] = useState<Website | null>(null);
  const [navData, setNavData] = useState<NavItemType[] | null>(null);

  const setWebsiteData = (website: Website, navData: NavItemType[]) => {
    // If the website is for 2025, treat it as the main website regardless of what comes from Strapi
    if (website && website.attributes && website.attributes.tahun === "2025") {
      const modifiedWebsite = {
        ...website,
        attributes: {
          ...website.attributes,
          is_main: true, // Override the is_main attribute to true for 2025
        },
      };
      setCurrentWebsite(modifiedWebsite);
    } else {
      setCurrentWebsite(website);
    }

    setNavData(navData);
  };

  return (
    <WebsiteContext.Provider
      value={{ currentWebsite, navData, setWebsiteData }}
    >
      {children}
    </WebsiteContext.Provider>
  );
};

export const useWebsite = () => {
  const context = useContext(WebsiteContext);
  if (!context) {
    throw new Error("useWebsite must be used within a WebsiteProvider");
  }
  return context;
};
