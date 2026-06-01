export default function CardSpeaker(AuxProps: {
  nama: string;
  jabatan: string;
  topic?: string;
  imageLink: string;
  borderColor?: string;
  textColor?: string;
}) {
  return (
    <div className="flex flex-col justify-start items-center p-2 w-[220px] group transition duration-300 hover:-translate-y-2">
      <div className="w-[180px] h-[180px] mb-4">
        <div
          className="w-full h-full rounded-full p-1.5 transition duration-300"
          style={{
            border: `6px solid ${AuxProps.borderColor || '#f79039'}`,
            boxShadow: `0 0 20px ${AuxProps.borderColor ? AuxProps.borderColor + '55' : 'rgba(247,144,57,0.3)'}`,
          }}
        >
          <div className="w-full h-full relative rounded-full overflow-hidden">
            <img
              src={process.env.NEXT_PUBLIC_IMAGE_BASE_URL + AuxProps.imageLink}
              alt="speaker"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>
      </div>
      <h1
        className="text-lg md:text-xl font-extrabold my-2 text-center"
        style={{ color: AuxProps.textColor }}
      >
        {AuxProps.nama}
      </h1>
      <h4
        className="text-sm md:text-base text-center opacity-90 leading-snug"
        style={{ color: AuxProps.textColor }}
        dangerouslySetInnerHTML={{ __html: AuxProps.jabatan }}
      ></h4>
      {AuxProps.topic && AuxProps.topic != "null" && (
        <h2
          className="text-sm md:text-base font-semibold text-center italic mt-2 opacity-80"
          style={{ color: AuxProps.textColor }}
          dangerouslySetInnerHTML={{ __html: '"' + AuxProps.topic + '"' }}
        ></h2>
      )}
    </div>
  );
}
