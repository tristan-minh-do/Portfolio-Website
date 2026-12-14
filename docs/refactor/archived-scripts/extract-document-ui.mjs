import fs from "node:fs";

const p =
  "C:/Users/Tristan Do/AppData/Roaming/Cursor/User/History/-77987942/uUY1.tsx";
const lines = fs.readFileSync(p, "utf8").split(/\r?\n/);
const slice = lines
  .slice(449, 824)
  .join("\n")
  .replace("const Header", "export const Header")
  .replace("const CardSkeletonBody", "export const CardSkeletonBody")
  .replace("const CardContent", "export const CardContent")
  .replace("const CardTitle", "export const CardTitle")
  .replace("const CardDescription", "export const CardDescription")
  .replace("const Card =", "export const Card =");

const out = `"use client";
import React from "react";
import { motion } from "motion/react";
import { cn } from "@/src/lib/utils";

${slice}
`;
fs.writeFileSync("src/components/templates/documents/product/document-ui.tsx", out);
console.log("wrote", out.length);
