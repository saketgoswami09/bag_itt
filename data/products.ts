export const products = [
  { id: "black-denim-jacket", brand: "BAGGATE STUDIO", name: "Black denim jacket", price: "₹ 4,250.00", image: "/assets/images/Black Denim Jacket with Red Label-2.png", alternateImage: "/assets/images/Washed-Black Denim Trucker Jacket Against Vermilion Wall-1.png" },
  { id: "black-ribbed-tank", brand: "BAGGATE STUDIO", name: "Black ribbed tank", price: "₹ 1,850.00", image: "/assets/images/Black ribbed tank on male model-2.png", alternateImage: "/assets/images/Black ribbed tank on vermilion wall-1.png" },
  { id: "plum-camp-shirt", brand: "BAGGATE STUDIO", name: "Midnight plum camp collar shirt", price: "₹ 2,850.00", image: "/assets/images/Midnight Plum Camp Collar Shirt.png", alternateImage: "/assets/images/Midnight plum camp collar shirt2.png" },
  { id: "ecru-oversized-tee", brand: "BAGGATE STUDIO", name: "Warm ecru oversized tee", price: "₹ 1,450.00", image: "/assets/images/Warm Ecru BAGIT Oversized Tee-2.png", alternateImage: "/assets/images/Ecru oversized tee against vermilion-1.png" },
  { id: "city-windbreaker", brand: "BAGGATE STUDIO", name: "The city windbreaker", price: "₹ 4,850.00" }, { id: "sunday-crewneck", brand: "BAGGATE STUDIO", name: "Sunday morning crewneck", price: "₹ 2,950.00" },
  { id: "throw-on-overshirt", brand: "BAGGATE STUDIO", name: "The throw-on overshirt", price: "₹ 3,250.00" }, { id: "everyday-ribbed-tank", brand: "BAGGATE STUDIO", name: "Everyday ribbed tank", price: "₹ 1,150.00" },
  { id: "wide-leg-jeans", brand: "BAGGATE STUDIO", name: "Off-duty wide leg jeans", price: "₹ 3,950.00", image: "/assets/images/BAGIT wide-leg jeans studio portrait-2.png", alternateImage: "/assets/images/Off-duty wide-leg jeans on vermilion wall-1.png" },
  { id: "soft-structure-trousers", brand: "BAGGATE STUDIO", name: "Soft structure trousers", price: "₹ 3,450.00" }, { id: "easy-move-track-pants", brand: "BAGGATE STUDIO", name: "Easy move track pants", price: "₹ 2,750.00" },
  { id: "denim-shorts", brand: "BAGGATE STUDIO", name: "Relaxed fit denim shorts", price: "₹ 2,150.00" }, { id: "after-hours-denim", brand: "BAGGATE STUDIO", name: "After hours denim", price: "₹ 3,850.00" },
  { id: "court-sneakers", brand: "BAGGATE STUDIO", name: "Weekend court sneakers", price: "₹ 4,650.00" }, { id: "everyday-bag", brand: "BAGGATE STUDIO", name: "Low-key everyday bag", price: "₹ 2,250.00" },
  { id: "canvas-tote", brand: "BAGGATE STUDIO", name: "Everywhere canvas tote", price: "₹ 1,250.00" },
];

export const priceInPaise = (formattedPrice: string) => Number(formattedPrice.replace(/[^0-9]/g, ""));
export const mrpInPaise = (formattedPrice: string) => Math.round(priceInPaise(formattedPrice) * 1.18 / 100) * 100;
