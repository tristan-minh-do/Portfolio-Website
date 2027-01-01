"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useSignIn, useSignUp } from "@clerk/nextjs";
import type { OAuthStrategy } from "@clerk/shared/types";

const SSO_CALLBACK = "/auth/sso-callback";
const AFTER_AUTH = "/";

export const socialProviders: { strategy: OAuthStrategy; label: string }[] = [
  { strategy: "oauth_google", label: "Google" },
  { strategy: "oauth_apple", label: "Apple" },
  { strategy: "oauth_github", label: "GitHub" },
];

type Step = "form" | "verify-email" | "second-factor";
type SecondFactor = "email_code" | "phone_code" | "totp";

type AuthMode = "signin" | "signup";
type AuthField = "email" | "password" | "name" | "code" | "form";

function authField(code: string): AuthField {
  if (code.includes("identifier") || code.includes("email") || code === "not_allowed_access") {
    return "email";
  }
  if (code.includes("password")) return "password";
  if (code.includes("name")) return "name";
  if (code.includes("code") || code.startsWith("verification_")) return "code";
  return "form";
}

function blockedAccess(error: { message?: string; longMessage?: string }) {
  return `${error.longMessage ?? ""} ${error.message ?? ""}`.toLowerCase().includes("not allowed to access");
}

function shortAuthMessage(
  error: { code?: string; message?: string; longMessage?: string } | null | undefined,
  mode: AuthMode,
) {
  if (!error) return null;
  const code = error.code ?? "";
  const field = authField(code);

  if (blockedAccess(error) || code === "form_identifier_not_found") {
    return mode === "signin" ? "No account found for that email." : "That email can't be used.";
  }
  if (code === "not_allowed_access") return "That email can't be used.";
  if (code.startsWith("form_identifier_exists")) return "That email already has an account.";
  if (code.includes("format_invalid") && field === "email") return "Enter a valid email.";
  if (code === "form_password_incorrect" || code === "form_password_validation_failed") {
    return "Wrong password.";
  }
  if (code === "form_password_length_too_short") return "Password is too short.";
  if (code.includes("password")) return "Choose a different password.";
  if (code.includes("code") || code.startsWith("verification_")) return "That code is wrong.";
  if (code === "oauth_access_denied") return "Sign-in was cancelled.";
  if (code.includes("rate_limit") || code === "too_many_requests") return "Too many attempts. Wait a moment.";
  if (field === "email") return "Check your email and try again.";
  if (field === "password") return "Check your password and try again.";
  if (field === "name") return "Check your name and try again.";
  return "Something went wrong. Try again.";
}

function navigateAfterAuth(router: ReturnType<typeof useRouter>) {
  return ({
    session,
    decorateUrl,
  }: {
    session?: { currentTask?: { key: string } | null };
    decorateUrl: (path: string) => string;
  }) => {
    const destination = session?.currentTask
      ? `/auth/tasks/${session.currentTask.key}`
      : AFTER_AUTH;
    const url = decorateUrl(destination);
    if (url.startsWith("http")) {
      window.location.href = url;
      return;
    }
    router.push(url);
  };
}

export function useAuthForm() {
  const router = useRouter();
  const { signIn, errors: signInErrors, fetchStatus: signInFetch } = useSignIn();
  const { signUp, errors: signUpErrors, fetchStatus: signUpFetch } = useSignUp();

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [step, setStep] = useState<Step>("form");
  const [secondFactor, setSecondFactor] = useState<SecondFactor>("email_code");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [code, setCode] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [emailNotice, setEmailNotice] = useState<string | null>(null);
  const [passwordNotice, setPasswordNotice] = useState<string | null>(null);
  const [confirmNotice, setConfirmNotice] = useState<string | null>(null);
  const [nameNotice, setNameNotice] = useState<string | null>(null);
  const consumedOauthReturn = useRef(false);
  const resumedSignIn = useRef(false);

  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      // Back from the provider restores this page with the last OAuth call still
      // in flight, which leaves every provider button disabled.
      if (event.persisted) window.location.reload();
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const message = params.get("error");
    const nextMode = params.get("mode");
    if (!message && nextMode !== "signup" && nextMode !== "signin") return;
    if (consumedOauthReturn.current) return;

    if (nextMode === "signup" || nextMode === "signin") setMode(nextMode);
    if (message) {
      console.log("[auth] Social sign-in returned:", message, {
        signUpStatus: signUp.status,
        missingFields: signUp.missingFields,
        email: signUp.emailAddress,
      });
      setFormError(message.length > 80 ? "Couldn't sign in. Try again." : message);
    }
    if (signUp.emailAddress) setEmail(signUp.emailAddress);

    consumedOauthReturn.current = true;
    params.delete("error");
    params.delete("mode");
    const query = params.toString();
    const next = query ? `/auth?${query}` : "/auth";
    window.history.replaceState(window.history.state, "", next);
  }, [signUp.emailAddress, signUp.missingFields, signUp.status]);

  useEffect(() => {
    if (mode !== "signup" || email || !signUp.emailAddress) return;
    setEmail(signUp.emailAddress);
  }, [email, mode, signUp.emailAddress]);

  const isSignUp = mode === "signup";
  const busy = signInFetch === "fetching" || signUpFetch === "fetching";
  const activeErrors = step === "verify-email" || isSignUp ? signUpErrors : signInErrors;
  const report = (
    error: { code?: string; message?: string; longMessage?: string } | null | undefined,
  ) => {
    const message = shortAuthMessage(error, mode);
    if (!message || !error) return null;
    console.log("[auth]", error.code, error.longMessage || error.message);
    const field = blockedAccess(error) ? "email" : authField(error.code ?? "");
    setNameNotice(field === "name" ? message : null);
    setEmailNotice(field === "email" ? message : null);
    setPasswordNotice(field === "password" ? message : null);
    setConfirmNotice(null);
    setFormError(field === "form" || field === "code" ? message : null);
    return message;
  };

  const globalRaw = activeErrors.global?.[0];
  const globalError =
    globalRaw && authField(globalRaw.code ?? "") === "form"
      ? shortAuthMessage(globalRaw, mode)
      : null;

  const finishSignIn = async () => {
    if (signIn.status !== "complete") return;
    await signIn.finalize({ navigate: navigateAfterAuth(router) });
  };

  const finishSignUp = async () => {
    if (signUp.status !== "complete") return;
    await signUp.finalize({ navigate: navigateAfterAuth(router) });
  };

  const continueSignIn = async () => {
    if (signIn.status === "needs_second_factor" || signIn.status === "needs_client_trust") {
      const strategies = new Set(signIn.supportedSecondFactors.map((factor) => factor.strategy));
      if (strategies.has("email_code")) {
        const { error } = await signIn.mfa.sendEmailCode();
        if (error) {
          report(error);
          return;
        }
        setSecondFactor("email_code");
        setStep("second-factor");
        return;
      }
      if (strategies.has("phone_code")) {
        const { error } = await signIn.mfa.sendPhoneCode();
        if (error) {
          report(error);
          return;
        }
        setSecondFactor("phone_code");
        setStep("second-factor");
        return;
      }
      if (strategies.has("totp")) {
        setSecondFactor("totp");
        setStep("second-factor");
        return;
      }
      setFormError("This account needs another verification step.");
      return;
    }

    if (signIn.status === "needs_new_password") {
      setFormError("Reset your password to continue.");
      return;
    }

    if (signIn.status !== "complete") {
      setFormError("Check your email and password.");
      return;
    }

    await finishSignIn();
  };

  useEffect(() => {
    if (resumedSignIn.current) return;
    if (
      signIn.status !== "needs_second_factor" &&
      signIn.status !== "needs_client_trust" &&
      signIn.status !== "needs_new_password"
    ) {
      return;
    }
    resumedSignIn.current = true;
    setMode("signin");
    void continueSignIn();
  }, [signIn.status]);

  const signInWithPassword = async () => {
    const missingEmail = !email.trim();
    const missingPassword = !password;
    if (missingEmail || missingPassword) {
      setFormError(null);
      setEmailNotice(missingEmail ? "Enter your email." : null);
      setPasswordNotice(missingPassword ? "Enter your password." : null);
      return;
    }

    setEmailNotice(null);
    setPasswordNotice(null);
    const { error } = await signIn.password({
      emailAddress: email.trim(),
      password,
    });
    if (error) {
      report(error);
      return;
    }
    await continueSignIn();
  };

  const signUpWithPassword = async () => {
    const socialDraft =
      Boolean(signUp.id) && signUp.verifications.externalAccount.status === "verified";
    const missingEmail = !socialDraft && !email.trim();
    const missingPassword = !password;
    if (missingEmail || missingPassword) {
      setEmailNotice(missingEmail ? "Enter your email." : null);
      setPasswordNotice(missingPassword ? "Enter your password." : null);
      setConfirmNotice(null);
      setFormError(null);
      return;
    }
    if (password !== confirmPassword) {
      setEmailNotice(null);
      setPasswordNotice(null);
      setConfirmNotice("Passwords do not match.");
      setFormError(null);
      return;
    }

    const [firstName, ...rest] = name.trim().split(/\s+/);
    const lastName = rest.join(" ");
    const profile = {
      ...(firstName ? { firstName } : {}),
      ...(lastName ? { lastName } : {}),
    };
    const { error } = socialDraft
      ? await signUp.update({ password })
      : await signUp.password({
          emailAddress: email.trim(),
          password,
          ...profile,
        });
    if (error) {
      report(error);
      return;
    }

    if (signUp.isTransferable) {
      const { error: transferError } = await signIn.create({ transfer: true });
      if (transferError) {
        report(transferError);
        return;
      }
      await continueSignIn();
      return;
    }

    if (signUp.unverifiedFields.includes("email_address")) {
      const { error: sendError } = await signUp.verifications.sendEmailCode();
      if (sendError) report(sendError);
      setStep("verify-email");
      setCode("");
      return;
    }

    if (signUp.status !== "complete") {
      console.log("[auth] Sign-up stopped", signUp.status, signUp.missingFields);
      setFormError("Couldn't create the account. Try again.");
      return;
    }

    await finishSignUp();
  };

  const signInWithOAuth = async (strategy: OAuthStrategy) => {
    setFormError(null);
    await signUp.reset();
    await signIn.reset();
    const { error } = await signIn.sso({
      strategy,
      redirectUrl: AFTER_AUTH,
      redirectCallbackUrl: `${SSO_CALLBACK}?intent=signIn`,
    });
    if (error) {
      console.log("[auth] signIn.sso failed", strategy, error);
      report(error);
    }
  };

  const signUpWithOAuth = async (strategy: OAuthStrategy) => {
    setFormError(null);
    await signIn.reset();
    await signUp.reset();
    const { error } = await signUp.sso({
      strategy,
      redirectUrl: AFTER_AUTH,
      redirectCallbackUrl: `${SSO_CALLBACK}?intent=signUp`,
    });
    if (error) {
      console.log("[auth] signUp.sso failed", strategy, error);
      report(error);
    }
  };

  const verifyEmailCode = async () => {
    const { error } = await signUp.verifications.verifyEmailCode({ code });
    if (error) {
      report(error);
      return;
    }
    await finishSignUp();
  };

  const verifySecondFactor = async () => {
    const { error } =
      secondFactor === "phone_code"
        ? await signIn.mfa.verifyPhoneCode({ code })
        : secondFactor === "totp"
          ? await signIn.mfa.verifyTOTP({ code })
          : await signIn.mfa.verifyEmailCode({ code });
    if (error) {
      report(error);
      return;
    }
    await finishSignIn();
  };

  const resendCode = async () => {
    setFormError(null);
    const { error } =
      step === "verify-email"
        ? await signUp.verifications.sendEmailCode()
        : secondFactor === "phone_code"
          ? await signIn.mfa.sendPhoneCode()
          : await signIn.mfa.sendEmailCode();
    if (error) report(error);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    if (step === "verify-email") {
      await verifyEmailCode();
      return;
    }
    if (step === "second-factor") {
      await verifySecondFactor();
      return;
    }
    if (isSignUp) {
      await signUpWithPassword();
      return;
    }
    await signInWithPassword();
  };

  const switchMode = () => {
    setMode(isSignUp ? "signin" : "signup");
    setStep("form");
    setPassword("");
    setConfirmPassword("");
    setCode("");
    setFormError(null);
    setEmailNotice(null);
    setPasswordNotice(null);
    setConfirmNotice(null);
    setNameNotice(null);
    void signIn.reset();
    void signUp.reset();
  };

  const title =
    step === "verify-email"
      ? "Check your email"
      : step === "second-factor"
        ? "Verify it's you"
        : isSignUp
          ? "Create an account"
          : "Welcome back";
  const subtitle =
    step === "verify-email"
      ? `Enter the code sent to ${email.trim()}`
      : step === "second-factor"
        ? secondFactor === "totp"
          ? "Enter the code from your authenticator app."
          : "Enter the verification code we just sent."
        : "We empower developers and technical teams to create, simulate, and manage AI-driven workflows visually";

  return {
    mode,
    step,
    secondFactor,
    isSignUp,
    busy,
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    code,
    setCode,
    title,
    subtitle,
    formError,
    globalError,
    emailNotice,
    passwordNotice,
    confirmNotice,
    nameNotice,
    nameError: shortAuthMessage(signUpErrors.fields.firstName, mode) || shortAuthMessage(signUpErrors.fields.lastName, mode),
    emailError: shortAuthMessage(
      isSignUp ? signUpErrors.fields.emailAddress : signInErrors.fields.identifier,
      mode,
    ),
    passwordError: shortAuthMessage(
      isSignUp ? signUpErrors.fields.password : signInErrors.fields.password,
      mode,
    ),
    codeError: shortAuthMessage(
      step === "verify-email" ? signUpErrors.fields.code : signInErrors.fields.code,
      mode,
    ),
    handleSubmit,
    switchMode,
    signInWithPassword,
    signUpWithPassword,
    signInWithOAuth,
    signUpWithOAuth,
    verifyEmailCode,
    verifySecondFactor,
    resendCode,
  };
}
