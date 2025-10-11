import About from "./components/About";
import { LandingPage } from "./components/LandingPage";
import styles from "./page.module.css";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Siva",
  description: "A MERN / MEAN Developer",
};

export default function Home() {
  return (
    <div className={styles.page}>
      <h2>Hello </h2>
      <LandingPage />
      <About />
    </div>
  );
}
