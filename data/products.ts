export const products = [
  { id: "black-denim-jacket", category: "Upper wear", brand: "BAGGATE STUDIO", name: "Black denim jacket", price: "425000", image: "/assets/images/Black Denim Jacket with Red Label-2.png", alternateImage: "/assets/images/Washed-Black Denim Trucker Jacket Against Vermilion Wall-1.png" },
  { id: "black-ribbed-tank", category: "Upper wear", brand: "BAGGATE STUDIO", name: "Black ribbed tank", price: "185000", image: "/assets/images/Black ribbed tank on male model-2.png", alternateImage: "/assets/images/Black ribbed tank on vermilion wall-1.png" },
  { id: "plum-camp-shirt", category: "Upper wear", brand: "BAGGATE STUDIO", name: "Midnight plum camp collar shirt", price: "285000", image: "/assets/images/Midnight Plum Camp Collar Shirt.png", alternateImage: "/assets/images/Midnight plum camp collar shirt2.png" },
  { id: "ecru-oversized-tee", category: "Upper wear", brand: "BAGGATE STUDIO", name: "Warm ecru oversized tee", price: "145000", image: "/assets/images/Warm Ecru BAGIT Oversized Tee-2.png", alternateImage: "/assets/images/Ecru oversized tee against vermilion-1.png" },
  { id: "city-windbreaker", category: "Upper wear", brand: "BAGGATE STUDIO", name: "The city windbreaker", price: "485000" },
  { id: "sunday-crewneck", category: "Upper wear", brand: "BAGGATE STUDIO", name: "Sunday morning crewneck", price: "295000" },
  { id: "throw-on-overshirt", category: "Upper wear", brand: "BAGGATE STUDIO", name: "The throw-on overshirt", price: "325000" },
  { id: "everyday-ribbed-tank", category: "Upper wear", brand: "BAGGATE STUDIO", name: "Everyday ribbed tank", price: "115000" },
  { id: "wide-leg-jeans", category: "Bottoms", brand: "BAGGATE STUDIO", name: "Off-duty wide leg jeans", price: "395000", image: "/assets/images/BAGIT wide-leg jeans studio portrait-2.png", alternateImage: "/assets/images/Off-duty wide-leg jeans on vermilion wall-1.png" },
  { id: "soft-structure-trousers", category: "Bottoms", brand: "BAGGATE STUDIO", name: "Soft structure trousers", price: "345000" },
  { id: "easy-move-track-pants", category: "Bottoms", brand: "BAGGATE STUDIO", name: "Easy move track pants", price: "275000" },
  { id: "denim-shorts", category: "Bottoms", brand: "BAGGATE STUDIO", name: "Relaxed fit denim shorts", price: "215000" },
  { id: "after-hours-denim", category: "Bottoms", brand: "BAGGATE STUDIO", name: "After hours denim", price: "385000" },
  { id: "court-sneakers", category: "Footwear", brand: "BAGGATE STUDIO", name: "Weekend court sneakers", price: "465000" },
  { id: "everyday-bag", category: "Accessories", brand: "BAGGATE STUDIO", name: "Low-key everyday bag", price: "225000" },
  { id: "canvas-tote", category: "Accessories", brand: "BAGGATE STUDIO", name: "Everywhere canvas tote", price: "125000" },
];

export const priceInPaise = (price: string) => Number(price);
export const mrpInPaise = (price: string) => Math.round(priceInPaise(price) * 1.18 / 100) * 100;
export const formatPaise = (paise: number) => `₹${(paise / 100).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
