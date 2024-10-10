/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */
import Image from "next/image";
import styles from "./header.module.scss";
import LogoUrr from "../../assets/logo.png";
import ButtonWhatsApp from "../buttons/ButtonWhatsApp";

const Header = () => {
  return (
    <header className={styles.headerWrapper}>
      <div className={styles.header}>
        <Image
          className={styles.logo}
          src={LogoUrr}
          alt="logo"
          loading="lazy"
        />
        <div className={styles.mainHeaderBlock}>
          <div className={styles.textHeader}>
            <h1>
              Your Trusted
              <br />
              Online Casino Games Provider
            </h1>
            <p>
              Powering world-class casinos with cutting-edge games, unmatched
              reliability, and seamless player experiences
            </p>
          </div>
          <ButtonWhatsApp />
        </div>
      </div>
    </header>
  );
};

export default Header;
