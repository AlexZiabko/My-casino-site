/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */
import Image from "next/image";
import { urlFor } from "../../../sanity/lib/client";
import styles from "./gameCard.module.scss";
import ButtonPlayDemo from "../buttons/ButtonPlayDemo";
import { useState } from "react";

type GameCardProps = {
  name: string;
  image: SanityImageSource;
  url: string;
  color: string;
};

const GameCard = ({ name, image, url, color }: GameCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const openWindowHandler = () => {
    window.open(url);
  };

  return (
    <div
      className={styles.gameCard}
      onClick={openWindowHandler}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {image ? (
        <>
          <Image
            className={styles.mainIng}
            src={urlFor(image).url()}
            alt={name}
            loading="lazy"
            width={200}
            height={200}
          />
          <div
            className={styles.bgColor}
            style={{
              background: `linear-gradient(180deg, rgba(255, 45, 85, 0) 0%, var(${color}) 100%)`,
            }}
          ></div>
          <div className={styles.btnWrapper}>
            <ButtonPlayDemo isHovered={isHovered} />
          </div>
          <div className={styles.gameName}>{name}</div>
        </>
      ) : (
        ""
      )}
    </div>
  );
};

export default GameCard;
