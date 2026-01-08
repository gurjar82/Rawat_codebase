import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.div className="section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h2>About Us</h2>
      <p>
        OLD RAWAT ELECTRICALS was established in 2010 and is a leading crane rental
        and electrical services company in India.
      </p>
      <p>
        We specialize in heavy lifting, factory fitting, and 11KV & 33KV electrical work.
      </p>
    </motion.div>
  );
}
