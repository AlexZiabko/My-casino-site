"use client";
import Header from "./componets/header/Header";
import GameList from "./componets/gameList/GameList";
import Footer from "./componets/footer/Footer";
import Features from "./componets/features/Features";
import Conversation from "./componets/letsConversation/Conversation";
import Notification from "./componets/notification/Notification";
import { useEffect } from "react";

import Caching from "./cacheCliner";

const Home = () => {
  useEffect(() => {
    Caching();
  }, []);

  return (
    <>
      {" "}
      <Notification />
      <Header />
      <main>
        <GameList />
        <Conversation />
        <Features />
      </main>
      <Footer />
    </>
  );
};

export default Home;
