"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useClerk, useUser } from "@clerk/nextjs";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/src/lib/utils";
import { Button } from "./button";

const AUTH_BUTTON_DELAY_MS = 1000;

let authButtonShownAt = 0;
const authButtonListeners = new Set<(ready: boolean) => void>();

function authButtonIsReady() {
  return authButtonShownAt !== 0 && Date.now() - authButtonShownAt >= AUTH_BUTTON_DELAY_MS;
}

function subscribeAuthButton(onChange: (ready: boolean) => void) {
  if (authButtonShownAt === 0) {
    authButtonShownAt = Date.now();
    window.setTimeout(() => {
      authButtonListeners.forEach((listener) => listener(true));
    }, AUTH_BUTTON_DELAY_MS);
  }

  authButtonListeners.add(onChange);
  onChange(authButtonIsReady());
  return () => {
    authButtonListeners.delete(onChange);
  };
}

export function NavAppear({
  className,
  children,
  suppressed = false,
}: {
  className?: string;
  children: ReactNode;
  suppressed?: boolean;
}) {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(authButtonIsReady);
  const show = ready && !suppressed;
  const shownOnMount = useRef(show).current;

  useEffect(() => subscribeAuthButton(setReady), []);

  return (
    <motion.span
      initial={shownOnMount ? false : { opacity: 0 }}
      animate={{ opacity: show ? 1 : 0 }}
      transition={{
        duration: reduce || shownOnMount || !show ? 0 : 0.45,
        ease: [0.6, 0.05, 0.1, 0.9],
      }}
      className={cn(className ? "flex min-w-0" : "inline-flex", className)}
      style={{ pointerEvents: show ? "auto" : "none" }}
      aria-hidden={show ? undefined : true}
    >
      {children}
    </motion.span>
  );
}

export function NavAuthButton({
  variant = "simple",
  background,
  className,
  onNavigate,
}: {
  variant?: "simple" | "alternative";
  background?: boolean;
  className?: string;
  onNavigate?: () => void;
}) {
  const { isLoaded, isSignedIn } = useUser();
  const { signOut } = useClerk();
  const wide = Boolean(className);

  const placeholder = (
    <Button
      type="button"
      variant={variant}
      background={background}
      tabIndex={-1}
      aria-hidden
      className={cn("invisible pointer-events-none", wide && "w-full")}
    >
      Sign out
    </Button>
  );

  const signOutButton = (
    <Button
      type="button"
      variant={variant}
      background={background}
      className={cn("cursor-pointer", wide && "w-full")}
      onClick={() => {
        onNavigate?.();
        void signOut({ redirectUrl: "/" });
      }}
    >
      Sign out
    </Button>
  );

  const login = (
    <Button
      variant={variant}
      background={background}
      className={cn("cursor-pointer", wide && "w-full")}
      as={Link}
      href="/auth"
      onClick={onNavigate}
    >
      Login
    </Button>
  );

  return (
    <NavAppear className={className} suppressed={!isLoaded}>
      {!isLoaded ? placeholder : isSignedIn ? signOutButton : login}
    </NavAppear>
  );
}

export function NavHomeButton({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  const { isLoaded, isSignedIn, user } = useUser();
  const name = user?.username || user?.firstName || "there";
  const wide = Boolean(className);

  const backHome = (
    <Button
      as={Link}
      href="/"
      className={cn(wide && "min-w-0 w-full")}
      onClick={onNavigate}
    >
      Back Home
    </Button>
  );

  const greeting = (
    <Button
      as={Link}
      href="/"
      className={cn("gap-2 overflow-hidden", wide && "min-w-0 w-full")}
      onClick={onNavigate}
    >
      <span className="min-w-0 truncate">Hi, {name}</span>
      {user?.imageUrl ? (
        <img
          src={user.imageUrl}
          alt=""
          className="size-5 shrink-0 rounded-full object-cover"
        />
      ) : null}
    </Button>
  );

  return (
    <NavAppear className={className} suppressed={!isLoaded}>
      {!isLoaded ? (
        <span className="invisible" aria-hidden>
          {backHome}
        </span>
      ) : isSignedIn ? (
        greeting
      ) : (
        backHome
      )}
    </NavAppear>
  );
}
