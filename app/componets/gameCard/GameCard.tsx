/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */
import { urlFor } from "../../../sanity/lib/client";

type GameCardProps = {
  name: string;
  image: SanityImageSource; // Замените 'any' на более точный тип изображения
  url: string;
};

const GameCard = ({ name, image, url }: GameCardProps) => {
  return (
    <div className="game-card">
      <img src={urlFor(image).url()} alt={name} loading="lazy" />
      <h2>{name}</h2>
      <a href={url}>Play Now</a>
    </div>
  );
};

export default GameCard;
