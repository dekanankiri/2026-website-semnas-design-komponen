import Image from "next/image";

const Globe = () => {
  return (
    <div className="animate-spin" style={{ animationDuration: "20s" }}>
      <Image
        src="/img/26/2026_element5.png"
        alt=""
        width={600}
        height={600}
        className="opacity-50"
      />
    </div>
  );
};

export default Globe;
