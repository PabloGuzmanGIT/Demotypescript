import Image from "next/image";
import type {Metadata} from "next";
import Hero from "@/src/shared/components/ui/Hero";

export const metadata: Metadata = {
  title: "Home Page",
  description: "Este es el landing page de mi proyecto de Next.js 13 con TypeScript y TailwindCSS",
};

export default function Home() {
  return (
    < >   
        <Hero />  
    </>
  );
}
 