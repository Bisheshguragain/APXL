"use client";

import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode };

export function Link({ href, children, ...props }: LinkProps) {
  return <NextLink href={href} {...props}>{children}</NextLink>;
}

export function useLocation(): [string, (path: string) => void] {
  const pathname = usePathname() || "/";
  const router = useRouter();
  return [pathname, (path: string) => router.push(path)];
}

export function useParams<T extends Record<string, string | undefined> = Record<string, string | undefined>>(): T {
  const pathname = usePathname() || "/";
  return { slug: pathname.split("/").filter(Boolean).at(-1) } as unknown as T;
}
