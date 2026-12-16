"use client";

import { motion } from "framer-motion";
import type { RefObject } from "react";
import { useFly } from "@/UI/FlyProvider";
import Icon from "@/UI/Icon";
import { useStore } from "@/lib/store";

type Props = { slug: string; name: string; image: string; from?: RefObject<HTMLElement | null>; className?: string };

export default function WishButton({ slug, name, image, from, className = "" }: Props) {
  const { wishlist, toggleWish } = useStore();
  const fly = useFly();
  const on = wishlist.includes(slug);
  return (
    <motion.button type="button" whileTap={{ scale: 0.8 }} aria-pressed={on} aria-label={`${on ? "Remove" : "Save"} ${name} ${on ? "from" : "to"} wishlist`}
      onClick={(e) => {
        if (!on) fly(from?.current ?? e.currentTarget, image, "wishlist");
        toggleWish(slug);
      }}
      className={`grid size-11 place-items-center rounded-full bg-mocha-deep/80 ${on ? "text-amber-bright" : "text-gold"} ${className}`}>
      <Icon name="heart" filled={on} className="size-5" />
    </motion.button>
  );
}
