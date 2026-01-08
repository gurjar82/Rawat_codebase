import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/918107181325"
      className="whatsapp"
      target="_blank"
      rel="noreferrer"
    >
      <FaWhatsapp size={30} />
    </a>
  );
}
