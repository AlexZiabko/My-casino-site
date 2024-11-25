/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */
import { PortableText } from "@portabletext/react";
import ButtonWhatsApp from "../buttons/ButtonWhatsApp";
import styles from "./footer.module.scss";

import Cube from "../../assets/cube_cross.png";
import NexusLogo from "../../assets/nexusLogo.png";
import Image from "next/image";
import { TypedObject } from "sanity";
import { useEffect, useState } from "react";
import client from "@/sanity/lib/client";

type Footer = {
  title: TypedObject | TypedObject[];
  sub_title: TypedObject | TypedObject[];
};

const Footer = () => {
  const [footerData, setFooterData] = useState<Footer>();

  useEffect(() => {
    const fetchGames = async () => {
      const footerData = await client.fetch(`*[_type == "footer"]`);
      setFooterData(footerData[0]);
    };

    fetchGames();
  }, []);

  return (
    <footer className={styles.footerWrapper}>
      <div className={styles.footer}>
        <div className={styles.footerTitle}>
          {footerData?.title ? (
            <PortableText value={footerData.title} />
          ) : (
            <h2>Let’s find a way to scale your product!</h2>
          )}
        </div>
        <ButtonWhatsApp invert={true} />
        <div className={styles.divider}></div>
        {footerData?.sub_title ? (
          <div className={styles.companyStamp}>
            <PortableText value={footerData.sub_title} />
          </div>
        ) : (
          <p className={styles.companyStamp}>
            © 2024 Your Company Name. All rights reserved.
          </p>
        )}
        <div className={styles.companyStampNex}>
          <Image
            className={styles.nexusImg}
            src={NexusLogo}
            alt="nexus"
            loading="lazy"
          />
        </div>
      </div>
      <Image className={styles.cubeImg} src={Cube} alt="cube" loading="lazy" />
    </footer>
  );
};

export default Footer;
