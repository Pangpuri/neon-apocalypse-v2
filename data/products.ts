// /lib/data/products.ts
export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
}

// ✅ all product
export const products: Product[] = [
  { id: "p1", name: "Neon Blade", price: 99, image: "/NeonBlade.png" },
  { id: "p2", name: "Void Hoodie", price: 149, image: "/VoidHoodie.png" },
  { id: "p3", name: "CyberSnack V2", price: 19, image: "/CyberSnackV2.png" },
  { id: "p4", name: "Quantum Bot", price: 119, image: "/QuantumBot.png" },
  { id: "p5", name: "DeathRay Gun", price: 219, image: "/DeathRayGun.png" },
  { id: "p6", name: "PowerBox NFT", price: 219, image: "/PowerBoxNFT.png" },
  { id: "p7", name: "Neon Jacket", price: 309, image: "/NeonJacket.png" },
  { id: "p8", name: "Energy Cystal", price: 419, image: "/EnergyCystal.png" },


];