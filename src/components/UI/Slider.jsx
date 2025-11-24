import { useRef } from "react";
import "../../style/Carousel.css";
const Appsdata = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1506765515384-028b60a970df",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1519682337058-a94d519337bc",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1526045612212-70caf35c14df",
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1526045612212-70caf35c14df",
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1481277542470-605612bd2d61",
  },
  {
    id: 7,
    url: "https://images.unsplash.com/photo-1481277542470-605612bd2d61",
  },
  {
    id: 8,
    url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
  },
  {
    id: 9,
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  },
  {
    id: 10,
    url: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
  },
  {
    id: 11,
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  },
];

export default function Slider() {
  return (
    <div className="carouselContainer">
      <ul className="carousel carousel--scroll-buttons carousel--offscreen-inert">
        {Appsdata.map((card, i) => (
          <li className="carousel__slide item" key={i}>
            <img src={card.url} alt={card.id} />
          </li>
        ))}
      </ul>
    </div>
  );
}
