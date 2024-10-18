/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */

import { useEffect, useState } from "react";
import ButtonNotification from "../buttons/ButtonNotification";
import styles from "./notification.module.scss";

const Notification = () => {
  const [isOpen, setIsOpen] = useState(true);

  const openHandler = () => {
    setIsOpen(false);
  };
  const [referrer, setReferrer] = useState("");

  useEffect(() => {
    setReferrer(document.referrer);
  }, []);

  console.log(referrer);

  const handleGoBack = () => {
    if (referrer) {
      window.location.href = referrer;
    } else {
      window.location.href = "/";
    }
  };

  return (
    <div
      style={isOpen ? { display: "flex" } : { display: "none" }}
      className={styles.notificationWrapper}
    >
      <div className={styles.notification}>
        <div className={styles.textBlock}>
          <div className={styles.title}>
            Gameswiss content is intended for persons 18 years or older.
          </div>
          <div className={styles.subTitle}>
            Please confirm you met the legal age requirement to continue
          </div>
        </div>
        <div className={styles.buttonBlock}>
          <ButtonNotification onClick={openHandler} />
          <div className={styles.btnBack} onClick={handleGoBack}>
            No, take me back
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notification;
