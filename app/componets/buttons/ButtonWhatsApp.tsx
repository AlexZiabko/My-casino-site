/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */
import React from "react";
import styles from "./buttonWhatsApp.module.scss";
import WhatsAppIcon from "../../assets/button_wht_icon.svg";
import Image from "next/image";

export default function ButtonWhatsApp() {
  return (
    <button className={styles.buttonWhatsApp}>
      <div className={styles.imgWrapper}>
        <Image src={WhatsAppIcon} alt="logo" loading="lazy" />
      </div>

      <div className={styles.animationText}>
        <div className={styles.bntText}>WhatsApp Business</div>
        <div className={styles.bntText2}>WhatsApp Business</div>
      </div>
    </button>
  );
}
