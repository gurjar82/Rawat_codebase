import { motion } from "framer-motion";
import heroImg from "../assets/hero.jpg";

export default function Home() {
  return (
    <motion.section
      className="hero"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,.6), rgba(0,0,0,.6)), url(${heroImg})`
      }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h1>India’s Trusted Crane Rental Partner</h1>
      <p>50 Ton – 350 Ton Cranes | Factory Fitting | Electrical Works</p>
      <a href="tel:8107181325" className="btn">Call Now</a>
    </motion.section>
  );
}
