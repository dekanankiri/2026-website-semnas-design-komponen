// export default function Heading(AuxProps: any) {
//   return (
//     <div className="flex justify-center">
//       <h1 className="relative z-10 text-2xl text-center md:text-3xl lg:text-4xl text-white font-extrabold before:border-t-4 before:border-secondaryLight before:block before:absolute before:w-[80%] before:left[50%] before:right[50%] before:-bottom-[10px] uppercase">
//         {AuxProps.text}
//       </h1>
//     </div>
//   );
// }

export default function Heading(AuxProps: any) {
  return (
    <div className="flex justify-center mb-2">
      <h1
        className="relative z-10 text-2xl text-center md:text-3xl lg:text-4xl font-extrabold uppercase"
        style={{ color: AuxProps.textColor }}
      >
        {AuxProps.text}
        <span
          className="absolute -bottom-4 left-0 right-0 w-1/3 mx-auto h-1"
          style={{ backgroundColor: AuxProps.bgColor }}
        ></span>
      </h1>
    </div>
  );
}
