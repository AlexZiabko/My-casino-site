/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */
import React from "react";
import styles from "./buttonPlayDemo.module.scss";
import BtnIcon from "../../assets/button_icon.svg";
import BtnIconInvert from "../../assets/button_icon_invert.svg";
import BtnIconPlayMobile from "../../assets/playMobile.svg";
import Image from "next/image";

export default function ButtonPlayDemo() {
  return (
    <button className={styles.buttonPlayDemo}>
      <div className={styles.imgWrapper}>
        <Image
          className={styles.btnIconMobile}
          src={BtnIconPlayMobile}
          alt="logo"
          loading="lazy"
        />
        <Image
          className={styles.btnIcon}
          src={BtnIcon}
          alt="logo"
          loading="lazy"
        />
        <Image
          className={styles.btnIconInvert}
          src={BtnIconInvert}
          alt="logo_invert"
          loading="lazy"
        />
      </div>

      <div className={styles.animationText}>
        <div className={styles.bntText}>Play demo</div>
        <div className={styles.bntText2}>Play demo</div>
      </div>
    </button>
  );
}
