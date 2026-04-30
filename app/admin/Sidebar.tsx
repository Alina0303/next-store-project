"use client";
import { adminLinks } from "@/utils/links";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

const Sidebar = () => {
  const pathName = usePathname();
  return (
    <aside>
      {adminLinks.map((item) => {
        const isActivePage = pathName === item.href;
        const variant = isActivePage ? "default" : "ghost";
        return (
          <Button
            key={item.href}
            asChild
            className="w-full mb-2 capitalize font-normal justify-start cursor-pointer"
            variant={variant}
          >
            <Link href={item.href}>{item.label}</Link>
          </Button>
        );
      })}
    </aside>
  );
};
export default Sidebar;
