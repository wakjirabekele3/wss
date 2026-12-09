import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const Logo = ({ className = "" }) => {
  return (
    <Image
      src="/assets/images/logo4.png"
      alt="Wako Software Solutions"
      width={60}
      height={60}
      priority
      className={cn("h-auto w-auto", className)}
    />
  );
};

export default Logo;