"use client";

import {
  TaskChooseOrganization,
  TaskResetPassword,
  TaskSetupMFA,
} from "@clerk/nextjs";
import { useParams } from "next/navigation";

export default function AuthTaskPage() {
  const { task } = useParams<{ task: string }>();
  const redirectUrlComplete = "/";

  if (task === "choose-organization") {
    return <TaskChooseOrganization redirectUrlComplete={redirectUrlComplete} />;
  }
  if (task === "reset-password") {
    return <TaskResetPassword redirectUrlComplete={redirectUrlComplete} />;
  }
  if (task === "setup-mfa") {
    return <TaskSetupMFA redirectUrlComplete={redirectUrlComplete} />;
  }

  return null;
}
