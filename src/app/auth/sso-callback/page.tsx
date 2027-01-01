"use client";

import { useEffect, useRef } from "react";
import { HandleSSOCallback, useSignIn } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

export default function SsoCallbackPage() {
  const router = useRouter();
  const { signIn } = useSignIn();
  const left = useRef(false);

  const goToAuth = (mode: "signin" | "signup") => {
    if (left.current) return;
    left.current = true;
    router.replace(mode === "signup" ? "/auth?mode=signup" : "/auth?mode=signin");
  };

  useEffect(() => {
    if (
      signIn.status === "needs_client_trust" ||
      signIn.status === "needs_second_factor" ||
      signIn.status === "needs_new_password"
    ) {
      goToAuth("signin");
    }
  }, [signIn.status]);

  return (
    <div className="flex min-h-dvh items-center justify-center px-6">
      <p className="text-sm text-muted-foreground">Finishing sign-in…</p>
      <HandleSSOCallback
        navigateToApp={({ session, decorateUrl }) => {
          left.current = true;
          const destination = session?.currentTask
            ? `/auth/tasks/${session.currentTask.key}`
            : "/";
          const url = decorateUrl(destination);
          if (url.startsWith("http")) {
            window.location.href = url;
            return;
          }
          router.push(url);
        }}
        navigateToSignIn={() => {
          goToAuth("signin");
        }}
        navigateToSignUp={() => {
          goToAuth("signup");
        }}
      />
    </div>
  );
}
