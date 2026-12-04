import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Pagination } from "swiper/modules";
import useIsMobile from "../hooks/useIsMobile";
import { CardFlix, CardFlixMobile } from "./Card";

const MOBILE_BREAKPOINTS = {
  0: { slidesPerView: 1 }, 220: { slidesPerView: 1.5 }, 280: { slidesPerView: 2 }, 320: { slidesPerView: 2.3 },
  360: { slidesPerView: 2.6 }, 420: { slidesPerView: 3.1 }, 480: { slidesPerView: 3.3 }, 550: { slidesPerView: 4 },
  640: { slidesPerView: 4.3 }, 768: { slidesPerView: 4.5 },
};
const DESKTOP_BREAKPOINTS = {
  768: { slidesPerView: 2.2, spaceBetween: 20 },
  1024: { slidesPerView: 3, spaceBetween: 30 },
  1280: { slidesPerView: 4, spaceBetween: 40 },
};

function RowSection({ title, extraClass, children }) {
  const [active, setActive] = useState(false);
  return (
    <section
      className={`list-section ${active ? "active" : ""}`}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
    >
      <div>
        <h2>{title}</h2>
        <div className={`list-card-project ${extraClass || ""}`}>{children}</div>
      </div>
    </section>
  );
}

/* Rangée de cartes façon Netflix */
export function CardRow({ title, items }) {
  const mobile = useIsMobile();
  return (
    <RowSection title={title}>
      <Swiper
        key={mobile ? "m" : "d"}
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        {...(mobile
          ? { spaceBetween: 10, breakpoints: MOBILE_BREAKPOINTS }
          : { spaceBetween: 20, slidesPerView: 1, breakpoints: DESKTOP_BREAKPOINTS })}
      >
        {items.map((it, i) => (
          <SwiperSlide key={i}>{mobile ? <CardFlixMobile item={it} /> : <CardFlix item={it} />}</SwiperSlide>
        ))}
      </Swiper>
    </RowSection>
  );
}

function isLight(hex = "#000") {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return 0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) > 160;
}

function LogoTile({ name, imageUrl, bgColor, noText }) {
  return (
    <div className="logo-tile" style={{ backgroundColor: bgColor }}>
      {imageUrl ? (
        <>
          <img src={imageUrl} alt={name} loading="lazy" />
          {!noText && <span className="badgeRed">{name}</span>}
        </>
      ) : (
        <span className="ph" style={{ fontSize: 20, color: isLight(bgColor) ? "#111" : "#fff", textShadow: "none" }}>
          {name}
        </span>
      )}
    </div>
  );
}

/* Rangée de logos (technos) */
export function LogoRow({ title, items }) {
  return (
    <RowSection title={title} extraClass="customize-swiper-slide">
      <Swiper
        modules={[Navigation, Pagination, FreeMode]}
        navigation
        pagination={{ clickable: true }}
        spaceBetween={15}
        slidesPerView="auto"
        freeMode
      >
        {items.map((it, i) => (
          <SwiperSlide key={i}><LogoTile {...it} /></SwiperSlide>
        ))}
      </Swiper>
    </RowSection>
  );
}
