"use client";

import HomePage from "@/components/HomePage";
import { Navbar } from "@/components/navbar";
import { DARK, LIGHT, Page } from "@/lib/theme";
import React, { useState } from "react";

const Home = () => {
  const [page, setPage] = useState<Page>("home");
  const [dark, setDark] = useState(true);

  const c = dark ? DARK : LIGHT;
  const nav = (p: Page) => {
    setPage(p);
    window.scrollTo(0, 0);
  };

  return (
    <div
      style={{
        background: c.bg,
        color: c.text,
        minHeight: "100vh",
        transition: "background 0.2s, color 0.2s",
      }}>
      <Navbar dark={dark} setDark={setDark} page={page} nav={nav} c={c} />
      {page === "home" && <HomePage nav={nav} c={c} />}
    </div>
  );
};

export default Home;
