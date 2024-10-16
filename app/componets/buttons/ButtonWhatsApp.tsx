/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */
import React, { useEffect, useState } from "react";
import styles from "./buttonWhatsApp.module.scss";
import WhatsAppIcon from "../../assets/button_wht_icon.svg";
import Image from "next/image";
import client from "@/sanity/lib/client";

type Props = {
  invert?: boolean;
};

export default function ButtonWhatsApp(props: Props) {
  const [whatsappNumber, setWhatsappNumber] = useState<string | null>(null);

  useEffect(() => {
    client
      .fetch(`*[_type == "settings"][0].whatsappNumber`)
      .then((number) => setWhatsappNumber(number))
      .catch(console.error);
  }, []);

  const openWhatsApp = () => {
    if (whatsappNumber) {
      const whatsappURL = `https://wa.me/${whatsappNumber}`;
      window.open(whatsappURL, "_blank");
    } else {
      alert("The WhatsApp number is unavailable");
    }
  };

  return (
    <button
      onClick={openWhatsApp}
      className={
        props.invert
          ? `${styles.buttonWhatsApp + " " + styles.invert}`
          : styles.buttonWhatsApp
      }
    >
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
