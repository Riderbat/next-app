"use client";

import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Button } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site.config";
import { layoutConfig } from "@/config/layout.config";
import RegistrationModal from "../modals/registration.modal";
import LoginModal from "../modals/login.modal";
import { useState } from "react";

export const Logo = () => {
  return (
    <Image
      src="/icons8-internet-96.png"
      alt={siteConfig.title}
      width={28}
      height={28}
      priority
    />
  );
};

export default function Header() {

  const pathname = usePathname();

  const [isRegistrationOpen,setIsRegistrationOpen] = useState(false)
  const [isLoginOpen,setIsLoginOpen] = useState(false)

  const getNavItems = () => {
    return siteConfig.navItems.map((item) => {
      const isActive = pathname === item.href;
      return (
        <NavbarItem key={item.href}>
          <Link href={item.href}
            color="foreground"
            className={`px-3 py-1
                  ${isActive ? "text-blue-500" : "text-foreground"}
                  hover:text-blue-300 hover:border
                  hover:border-blue-300 hover:rounded-md
                  transition-colors
                  transition-border
                  duration-200
                  `
            }
          >
            {item.label}
          </Link>
        </NavbarItem>
      )
    })
  }

  // const navItems = [
  //   { href: '/', label: 'Home' },
  //   { href: '/about', label: 'About' },
  //   { href: '/contact', label: 'Contact' },
  // ]

  return (
    <Navbar className={``} style={{ height: `${layoutConfig.haederHeight}` }}>
      <NavbarBrand>
        <Link href={'/'} className="flex gap-1 items-center">
          <Logo />
          <p className="font-bold text-inherit">{siteConfig.title}</p>
        </Link>

      </NavbarBrand>
      <NavbarContent className="hidden sm:flex gap-4" justify="center">
        {getNavItems()}
      </NavbarContent>
      <NavbarContent justify="end">
        <NavbarItem className="hidden lg:flex">
          <Button onPress={() =>setIsLoginOpen(true)} as={Link} color="primary" href="#" variant="flat">
            Логин
          </Button>
        </NavbarItem>
        <NavbarItem>
          <Button onPress={() =>setIsRegistrationOpen(true)} as={Link} color="primary" href="#" variant="flat">
            Регистрация
          </Button>
        </NavbarItem>
      </NavbarContent>

      <RegistrationModal
        isOpen={isRegistrationOpen}
        onClose={() => { setIsRegistrationOpen(false) }}
      />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => { setIsLoginOpen(false) }}
      />
    </Navbar>
  );
}
