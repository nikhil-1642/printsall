import { callLink, waLink } from "../config.js";
import { PhoneIcon, WhatsAppIcon } from "./Icons.jsx";

export default function MobileBar() {
  return (
    <div className="mbar">
      <a className="btn btn--ink" href={callLink()}><PhoneIcon /> Call</a>
      <a className="btn btn--wa" href={waLink("Hi Printsall!")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> WhatsApp</a>
    </div>
  );
}
