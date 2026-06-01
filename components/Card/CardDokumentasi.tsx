import doc_icon from "@/public/img/camera.png";
import materi from "@/public/img/materi.png";
import poisson from "@/public/img/poisson.png";
import Link from "next/link";
import Heading from "../Typography/Heading";

export default function CardDokumentasi(props: {
  textColor: string;
  tabColor: string;
  linkMateri: string;
  linkDokumentasi: string;
  cardTextColor: string;
  bgHeadColor: string;
  bgColor: string;
  cardColor: string;
}) {
  return (
    <div
      className="flex justify-center gap-x-4 mb-12 lg:mb-16"
      style={{ backgroundColor: props.bgColor }}
    >
      <div className="event-container">
        <div className="mb-10">
          <Heading
            text="Dokumentasi dan Materi"
            textColor={props.textColor}
            bgColor={props.bgHeadColor}
          />
        </div>
        <div className="event-wrapper lg: mt-12">
          <div
            className="event-card relative z-10"
            style={{ backgroundColor: props.cardColor }}
          >
            <img
              className="doc-card-img mt-5 mx-auto"
              src={doc_icon.src}
              alt="Dokumentasi"
            />
            <div className="my-12">
              <p
                className="text-xl font-bold"
                style={{ color: props.cardTextColor }}
              >
                Dokumentasi Kegiatan
              </p>
              <div className="event-card-button">
                <Link
                  className="event-info-btn"
                  target="_blank"
                  href={props.linkDokumentasi}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = props.bgHeadColor;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = props.bgColor;
                  }}
                >
                  <p>Menuju Drive</p>
                </Link>
              </div>
            </div>
          </div>
          <div className="event-card relative z-10">
            <img
              className="doc-card-img mt-5 mx-auto"
              src={materi.src}
              alt="MateriSeminar"
            />
            <div className="my-12">
              <p
                className="text-xl font-bold"
                style={{ color: props.cardTextColor }}
              >
                Materi Sesi Panel
              </p>
              <div className="event-card-button">
                <Link
                  className="event-info-btn"
                  href={props.linkMateri}
                  target="_blank"
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = props.bgHeadColor;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = props.bgColor;
                  }}
                >
                  <p>Menuju Drive</p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
