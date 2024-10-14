/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */
import Image from "next/image";
import GameCard from "../gameCard/GameCard";
import styles from "./features.module.scss";
import Triangle from "../../assets/triangleIcon.svg";
import Cross from "../../assets/Xicon.svg";

const Features = () => {
  return (
    <div className={styles.featuresWrapper}>
      <div className={styles.featuresHead}>
        <div className={styles.featuresHeadText}>
          Why сhoose us?
          <br />
          Key features that set us apart
        </div>
        <Image
          className={styles.triangle}
          src={Triangle}
          alt="triangle"
          loading="lazy"
        />
        <Image
          className={styles.cross}
          src={Cross}
          alt="Cross"
          loading="lazy"
        />
      </div>
      <div className={styles.featuresBody}></div>
    </div>
  );
};

export default Features;
