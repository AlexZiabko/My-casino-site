"use client";
import Header from "./componets/header/Header";
import GameList from "./componets/gameList/GameList";
import Footer from "./componets/footer/Footer";
import Features from "./componets/features/Features";
import Conversation from "./componets/letsConversation/Conversation";

const Home = () => {
  return (
    <>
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
