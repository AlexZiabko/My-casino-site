/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */
import Image from "next/image";
import GameCard from "../gameCard/GameCard";
import styles from "./conversation.module.scss";
import Triangle from "../../assets/triangleIcon.svg";
import Cross from "../../assets/Xicon.svg";
import ButtonWhatsApp from "../buttons/ButtonWhatsApp";

const Conversation = () => {
  return (
    <div className={styles.conversationWrapper}>
      <div className={styles.conversationText}>
        <div className={styles.conversationTitle}>
          Let’s start a conversation
        </div>
        <div className={styles.conversationSubTitle}>
          Would you like to start conversation with Gameswiss in any field? Drop
          us a line!
        </div>
      </div>
      <ButtonWhatsApp />
    </div>
  );
};

export default Conversation;
