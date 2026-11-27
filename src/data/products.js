import numberPlate from "../assets/products/number-plate.jpg";
import photoFrames from "../assets/products/photo-frames.jpg";
import poloTshirts from "../assets/products/polo-tshirts.jpg";
import ledBoards from "../assets/products/led-boards.jpg";
import fullSublimation from "../assets/products/full-sublimation.jpg";
import idLanyard from "../assets/products/id-lanyard.jpg";
import caps from "../assets/products/caps.jpg";
import mugs from "../assets/products/mugs.jpg";

export const CATEGORIES = ["All", "Wear", "Signs", "Gifts", "Office"];

export const PRODUCTS = [
  { id: 1, name: "Custom Mug Print", note: "Your photo or logo on a mug. Special offers available.", price: "₹250", unit: "per mug", category: "Gifts", image: mugs },
  { id: 2, name: "Sublimation T-shirts & DTF", note: "All types of brand prints on 160 GSM dot knit polos.", price: "₹350", unit: "per shirt", category: "Wear", image: poloTshirts },
  { id: 3, name: "Full T-shirt Sublimation", note: "Team jerseys with name, number and full-colour art.", price: "₹350", unit: "per shirt", category: "Wear", image: fullSublimation },
  { id: 4, name: "3D LED Boards", note: "Shop name boards. Price depends on size and work type.", price: "₹1,100", unit: "per sq ft", category: "Signs", image: ledBoards },
  { id: 5, name: "Premium Photo Frames", note: "Memories framed well. All sizes available.", price: "₹350", unit: "starting", category: "Gifts", image: photoFrames },
  { id: 6, name: "Cap Logo Prints", note: "Caps in many colours, printed with your logo.", price: "₹120", unit: "starting", category: "Wear", image: caps },
  { id: 7, name: "ID Card & Lanyard", note: "Printed ID card with lanyard, sold as a set.", price: "₹70", unit: "per set", category: "Office", image: idLanyard },
  { id: 8, name: "IND & HSRP Number Plates", note: "Plates for all vehicle types.", price: "₹600", unit: "starting", category: "Office", image: numberPlate },
];

export const SERVICE_GROUPS = [
  { title: "Documents", icon: "doc", items: ["Xerox", "Colour prints", "A3 digital print", "300 GSM board print", "Lamination", "Charts", "Stationery"] },
  { title: "Apparel", icon: "shirt", items: ["T-shirt print", "Couple T-shirt print", "DTF & DTF roll print", "Sublimation print", "Cap print"] },
  { title: "Gifts", icon: "gift", items: ["Mug print", "Photo frames", "Customised gifts"] },
  { title: "Signs & banners", icon: "sign", items: ["Flex banners", "3D LED boards", "Boards", "Radium sticker cutting", "Office stickers & signage"] },
  { title: "Business", icon: "card", items: ["Visiting cards", "Business cards", "Flyers", "ID cards", "Number plates"] },
  { title: "Computer service", icon: "pc", items: ["Computer service", "Ask us for your task"] },
];
