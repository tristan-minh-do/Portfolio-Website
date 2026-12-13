"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/src/lib/utils";
import { BorderBeam } from "@/src/components/blocks/hero/hero-with-generated-prompt";

const ASSET = "https://assets.aceternity.com/screenshots";

const navItems = [
  { id: "one-api", index: "1.0", label: "One API for every model" },
  { id: "failover", index: "1.1", label: "Automatic failover & retries" },
  { id: "load-balancing", index: "1.2", label: "Load balancing" },
] as const;

const features = [
  {
    id: "one-api",
    title: "Use one API for every model",
    description:
      "Point your existing code at Respan instead of each provider. Swap gpt-4 for claude-sonnet by changing one string. No rewrite.",
    visual: "api" as const,
    imageLight: `${ASSET}/relay-api-light.webp`,
    imageDark: `${ASSET}/relay-api-dark.webp`,
  },
  {
    id: "failover",
    title: "Stay online when providers fail",
    description:
      "If a model goes down or rate-limits, Respan automatically retries and routes traffic to the next available provider. Your users never see the failure.",
    visual: "failover" as const,
    imageLight: `${ASSET}/relay-failover-light.webp`,
    imageDark: `${ASSET}/relay-failover-dark.webp`,
  },
  {
    id: "load-balancing",
    title: "Balance load across providers",
    description:
      "Spread traffic across models and regions automatically. Get better latency and cost without managing the routing yourself.",
    visual: "tracing" as const,
    imageLight: `${ASSET}/relay-tracing-light.webp`,
    imageDark: `${ASSET}/relay-tracing-dark.webp`,
  },
];

type IconProps = {
  className?: string;
  size?: number;
};

function ChevronIcon({ className, size = 16 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M11.3538 8.35378L6.35375 13.3538C6.3073 13.4002 6.25215 13.4371 6.19145 13.4622C6.13076 13.4874 6.0657 13.5003 6 13.5003C5.93431 13.5003 5.86925 13.4874 5.80856 13.4622C5.74786 13.4371 5.69271 13.4002 5.64625 13.3538C5.5998 13.3073 5.56295 13.2522 5.53781 13.1915C5.51267 13.1308 5.49973 13.0657 5.49973 13C5.49973 12.9343 5.51267 12.8693 5.53781 12.8086C5.56295 12.7479 5.5998 12.6927 5.64625 12.6463L10.2931 8.00003L5.64625 3.35378C5.55243 3.25996 5.49973 3.13272 5.49973 3.00003C5.49973 2.86735 5.55243 2.7401 5.64625 2.64628C5.74007 2.55246 5.86732 2.49976 6 2.49976C6.13269 2.49976 6.25993 2.55246 6.35375 2.64628L11.3538 7.64628C11.4002 7.69272 11.4371 7.74786 11.4623 7.80856C11.4874 7.86926 11.5004 7.93433 11.5004 8.00003C11.5004 8.06574 11.4874 8.1308 11.4623 8.1915C11.4371 8.2522 11.4002 8.30735 11.3538 8.35378Z"
        fill="currentColor"
      />
    </svg>
  );
}

function DotMatrixIcon({ className, size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle
        cx="6.8"
        cy="6.8"
        r="1.6"
        fill="currentColor"
        fillOpacity="0.18"
      />
      <circle cx="12" cy="6.8" r="1.6" fill="currentColor" />
      <circle
        cx="17.2"
        cy="6.8"
        r="1.6"
        fill="currentColor"
        fillOpacity="0.18"
      />
      <circle cx="6.8" cy="12" r="1.6" fill="currentColor" />
      <circle cx="11.9" cy="11.9" r="1.5" fill="currentColor" />
      <circle cx="17.2" cy="12" r="1.6" fill="currentColor" />
      <circle
        cx="6.8"
        cy="17.2"
        r="1.6"
        fill="currentColor"
        fillOpacity="0.18"
      />
      <circle cx="12" cy="17.2" r="1.6" fill="currentColor" />
      <circle
        cx="17.2"
        cy="17.2"
        r="1.6"
        fill="currentColor"
        fillOpacity="0.18"
      />
    </svg>
  );
}

function CheckCircleIcon({ className, size = 18 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M8.71529 1.63411C7.31477 1.63411 5.94571 2.04941 4.78122 2.8275C3.61673 3.60558 2.70912 4.7115 2.17317 6.00541C1.63721 7.29932 1.49698 8.7231 1.77021 10.0967C2.04344 11.4703 2.71785 12.7321 3.70817 13.7224C4.69848 14.7127 5.96022 15.3871 7.33383 15.6603C8.70743 15.9336 10.1312 15.7933 11.4251 15.2574C12.719 14.7214 13.825 13.8138 14.603 12.6493C15.3811 11.4848 15.7964 10.1158 15.7964 8.71525C15.7944 6.83782 15.0478 5.03786 13.7202 3.71032C12.3927 2.38277 10.5927 1.63609 8.71529 1.63411ZM11.8242 7.46652L8.01126 11.2794C7.96067 11.3301 7.9006 11.3703 7.83447 11.3977C7.76835 11.4251 7.69747 11.4392 7.62588 11.4392C7.5543 11.4392 7.48342 11.4251 7.41729 11.3977C7.35117 11.3703 7.29109 11.3301 7.24051 11.2794L5.6064 9.64533C5.50419 9.54312 5.44677 9.4045 5.44677 9.25995C5.44677 9.11541 5.50419 8.97678 5.6064 8.87457C5.7086 8.77236 5.84723 8.71494 5.99177 8.71494C6.13632 8.71494 6.27494 8.77236 6.37715 8.87457L7.62588 10.124L11.0534 6.69576C11.104 6.64515 11.1641 6.60501 11.2302 6.57762C11.2964 6.55023 11.3672 6.53613 11.4388 6.53613C11.5104 6.53613 11.5812 6.55023 11.6474 6.57762C11.7135 6.60501 11.7736 6.64515 11.8242 6.69576C11.8748 6.74637 11.9149 6.80645 11.9423 6.87257C11.9697 6.9387 11.9838 7.00957 11.9838 7.08114C11.9838 7.15271 11.9697 7.22358 11.9423 7.2897C11.9149 7.35583 11.8748 7.41591 11.8242 7.46652Z"
        fill="currentColor"
      />
    </svg>
  );
}

function XCircleIcon({ className, size = 18 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M8.71529 1.63399C7.31477 1.63399 5.94571 2.0493 4.78122 2.82738C3.61673 3.60547 2.70912 4.71139 2.17317 6.0053C1.63721 7.29921 1.49698 8.72299 1.77021 10.0966C2.04344 11.4702 2.71785 12.7319 3.70817 13.7223C4.69848 14.7126 5.96022 15.387 7.33383 15.6602C8.70743 15.9334 10.1312 15.7932 11.4251 15.2573C12.719 14.7213 13.825 13.8137 14.603 12.6492C15.3811 11.4847 15.7964 10.1156 15.7964 8.71513C15.7944 6.83771 15.0478 5.03774 13.7202 3.7102C12.3927 2.38266 10.5927 1.63598 8.71529 1.63399ZM11.2795 10.5086C11.3301 10.5592 11.3702 10.6193 11.3976 10.6854C11.425 10.7515 11.4391 10.8224 11.4391 10.8939C11.4391 10.9655 11.425 11.0364 11.3976 11.1025C11.3702 11.1686 11.3301 11.2287 11.2795 11.2793C11.2289 11.3299 11.1688 11.3701 11.1027 11.3975C11.0365 11.4249 10.9657 11.439 10.8941 11.439C10.8225 11.439 10.7517 11.4249 10.6855 11.3975C10.6194 11.3701 10.5593 11.3299 10.5087 11.2793L8.71529 9.48521L6.92185 11.2793C6.87125 11.3299 6.81116 11.3701 6.74504 11.3975C6.67892 11.4249 6.60805 11.439 6.53648 11.439C6.46491 11.439 6.39404 11.4249 6.32791 11.3975C6.26179 11.3701 6.20171 11.3299 6.1511 11.2793C6.10049 11.2287 6.06035 11.1686 6.03296 11.1025C6.00557 11.0364 5.99147 10.9655 5.99147 10.8939C5.99147 10.8224 6.00557 10.7515 6.03296 10.6854C6.06035 10.6193 6.10049 10.5592 6.1511 10.5086L7.94522 8.71513L6.1511 6.9217C6.04889 6.81949 5.99147 6.68087 5.99147 6.53632C5.99147 6.39178 6.04889 6.25315 6.1511 6.15094C6.25331 6.04873 6.39193 5.99131 6.53648 5.99131C6.68102 5.99131 6.81965 6.04873 6.92185 6.15094L8.71529 7.94506L10.5087 6.15094C10.5593 6.10033 10.6194 6.06019 10.6855 6.0328C10.7517 6.00541 10.8225 5.99131 10.8941 5.99131C10.9657 5.99131 11.0365 6.00541 11.1027 6.0328C11.1688 6.06019 11.2289 6.10033 11.2795 6.15094C11.3301 6.20155 11.3702 6.26163 11.3976 6.32776C11.425 6.39388 11.4391 6.46475 11.4391 6.53632C11.4391 6.60789 11.425 6.67876 11.3976 6.74489C11.3702 6.81101 11.3301 6.87109 11.2795 6.9217L9.48536 8.71513L11.2795 10.5086Z"
        fill="currentColor"
      />
    </svg>
  );
}

function RelayLogoIcon({ className, size = 26 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 26 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M24.3745 16.2497C24.3733 18.2745 23.6161 20.2259 22.2513 21.7215C20.8865 23.2172 19.0124 24.1494 16.9962 24.3354C14.98 24.5215 12.9669 23.9481 11.3514 22.7274C9.73595 21.5068 8.63442 19.727 8.26267 17.7366C9.55947 17.9778 10.8955 17.8997 12.1553 17.5089C13.4152 17.1182 14.5609 16.4266 15.4937 15.4939C16.4264 14.5611 17.118 13.4154 17.5087 12.1555C17.8995 10.8957 17.9776 9.55967 17.7364 8.26286C19.6012 8.60998 21.2857 9.59856 22.4981 11.0573C23.7105 12.516 24.3743 14.353 24.3745 16.2497ZM16.2495 8.12474C16.7483 8.12521 17.2461 8.17144 17.7364 8.26286C17.4658 6.80789 16.8029 5.45445 15.8193 4.34866C14.8358 3.24287 13.5688 2.42672 12.1553 1.98831C10.7418 1.5499 9.23544 1.50588 7.79875 1.861C6.36205 2.21612 5.04964 2.9569 4.00317 4.00337C2.9567 5.04984 2.21592 6.36225 1.8608 7.79895C1.50568 9.23564 1.5497 10.742 1.98811 12.1555C2.42652 13.569 3.24267 14.836 4.34846 15.8195C5.45426 16.8031 6.80769 17.466 8.26267 17.7366C8.04437 16.5639 8.08698 15.3575 8.38746 14.2031C8.68795 13.0486 9.23894 11.9746 10.0013 11.0571C10.7637 10.1396 11.7187 9.40125 12.7986 8.89446C13.8784 8.38767 15.0567 8.12487 16.2495 8.12474Z"
        fill="currentColor"
      />
    </svg>
  );
}

function SwapArrowsIcon({ className, size = 12 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M5.34081 7.73232C5.37458 7.76604 5.40136 7.80609 5.41964 7.85018C5.43791 7.89426 5.44732 7.94151 5.44732 7.98924C5.44732 8.03696 5.43791 8.08421 5.41964 8.1283C5.40136 8.17238 5.37458 8.21243 5.34081 8.24615L3.88827 9.6987C3.85455 9.73246 3.8145 9.75924 3.77041 9.77752C3.72633 9.79579 3.67908 9.8052 3.63135 9.8052C3.58363 9.8052 3.53638 9.79579 3.4923 9.77752C3.44821 9.75924 3.40816 9.73246 3.37444 9.6987L1.92189 8.24615C1.88816 8.21242 1.86139 8.17236 1.84313 8.12828C1.82487 8.0842 1.81548 8.03695 1.81548 7.98924C1.81548 7.94152 1.82487 7.89427 1.84313 7.85019C1.86139 7.80611 1.88816 7.76606 1.92189 7.73232C1.99003 7.66418 2.08245 7.6259 2.17881 7.6259C2.22653 7.6259 2.27377 7.6353 2.31786 7.65356C2.36194 7.67182 2.40199 7.69858 2.43573 7.73232L3.26822 8.56526V2.17907C3.26822 2.08276 3.30648 1.9904 3.37458 1.9223C3.44268 1.85419 3.53504 1.81594 3.63135 1.81594C3.72766 1.81594 3.82003 1.85419 3.88813 1.9223C3.95623 1.9904 3.99449 2.08276 3.99449 2.17907V8.56526L4.82698 7.73232C4.8607 7.69855 4.90075 7.67177 4.94484 7.6535C4.98892 7.63522 5.03617 7.62582 5.0839 7.62582C5.13162 7.62582 5.17887 7.63522 5.22296 7.6535C5.26704 7.67177 5.30709 7.69855 5.34081 7.73232ZM9.69844 3.37469L8.2459 1.92215C8.21217 1.88839 8.17212 1.8616 8.12804 1.84333C8.08395 1.82506 8.0367 1.81565 7.98898 1.81565C7.94126 1.81565 7.894 1.82506 7.84992 1.84333C7.80584 1.8616 7.76579 1.88839 7.73206 1.92215L6.27952 3.37469C6.21138 3.44283 6.1731 3.53525 6.1731 3.63161C6.1731 3.72797 6.21138 3.82039 6.27952 3.88853C6.34766 3.95667 6.44007 3.99495 6.53644 3.99495C6.6328 3.99495 6.72522 3.95667 6.79336 3.88853L7.62584 3.05559V9.44178C7.62584 9.53809 7.6641 9.63045 7.7322 9.69855C7.8003 9.76665 7.89267 9.80491 7.98898 9.80491C8.08529 9.80491 8.17765 9.76665 8.24575 9.69855C8.31386 9.63045 8.35211 9.53809 8.35211 9.44178V3.05559L9.1846 3.88853C9.25274 3.95667 9.34516 3.99495 9.44152 3.99495C9.53788 3.99495 9.6303 3.95667 9.69844 3.88853C9.76658 3.82039 9.80486 3.72797 9.80486 3.63161C9.80486 3.53525 9.76658 3.44283 9.69844 3.37469Z"
        fill="currentColor"
      />
    </svg>
  );
}

function DeepSeekIcon({ className, size = 20 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 29 29"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M22.7383 9.38826C22.5606 9.30119 22.4841 9.46713 22.3801 9.55143C22.3446 9.57863 22.3145 9.61397 22.2844 9.6466C22.0247 9.92399 21.7212 10.1063 21.3248 10.0845C20.7451 10.0518 20.2502 10.2341 19.8128 10.6774C19.7198 10.1307 19.4109 9.80431 18.9406 9.59493C18.6945 9.48612 18.4457 9.37731 18.2734 9.14067C18.1531 8.9721 18.1203 8.78442 18.0602 8.59946C18.0219 8.48796 17.9836 8.37369 17.8551 8.35464C17.7157 8.33291 17.661 8.44981 17.6063 8.54778C17.3876 8.94762 17.3028 9.38823 17.311 9.83428C17.3301 10.8379 17.7539 11.6375 18.596 12.206C18.6917 12.2713 18.7163 12.3365 18.6863 12.4318C18.6288 12.6276 18.5605 12.8179 18.5004 13.0138C18.4621 13.1389 18.4046 13.1661 18.2707 13.1117C17.8086 12.9186 17.4094 12.633 17.0567 12.2876C16.4579 11.7083 15.9166 11.0691 15.2412 10.5686C15.0827 10.4517 14.9241 10.3429 14.76 10.2395C14.071 9.57048 14.8502 9.02103 15.0307 8.9558C15.2193 8.8878 15.0963 8.65385 14.4866 8.65662C13.8769 8.65931 13.3191 8.86332 12.6082 9.1353C12.5044 9.17611 12.395 9.20599 12.2829 9.23047C11.6376 9.1081 10.9677 9.08085 10.2678 9.15978C8.94993 9.30662 7.89732 9.92948 7.12356 10.993C6.19397 12.2713 5.97525 13.7236 6.2432 15.2386C6.52482 16.8351 7.33957 18.157 8.59183 19.1905C9.89056 20.2621 11.3861 20.7871 13.0922 20.6864C14.1285 20.6266 15.2823 20.4879 16.5837 19.3864C16.9118 19.5496 17.2563 19.6148 17.8278 19.6638C18.268 19.7046 18.6918 19.642 19.0199 19.5741C19.5339 19.4652 19.4984 18.9893 19.3124 18.9022C17.8059 18.2005 18.1367 18.4861 17.836 18.2549C18.6016 17.3492 19.7554 16.4081 20.2065 13.3592C20.242 13.1171 20.212 12.9648 20.2065 12.769C20.2038 12.6493 20.2311 12.6031 20.3678 12.5895C20.7451 12.5459 21.1115 12.4426 21.4478 12.2577C22.4239 11.7246 22.8176 10.8488 22.9106 9.79894C22.9243 9.63845 22.9078 9.47251 22.7383 9.38826ZM14.2324 18.8369C12.7723 17.6892 12.0642 17.3111 11.7716 17.3274C11.4982 17.3438 11.5475 17.6566 11.6076 17.8606C11.6705 18.0618 11.7525 18.2005 11.8673 18.3773C11.9466 18.4943 12.0013 18.6683 11.7881 18.7989C11.3178 19.0899 10.5003 18.7009 10.462 18.6819C9.51052 18.1216 8.71487 17.3818 8.15435 16.3701C7.61298 15.3963 7.29858 14.3519 7.24661 13.2368C7.23294 12.9676 7.31222 12.8723 7.58017 12.8234C7.93287 12.7581 8.29653 12.7445 8.64923 12.7962C10.1394 13.0138 11.408 13.6801 12.4716 14.7354C13.0785 15.3365 13.5379 16.0546 14.0109 16.7563C14.514 17.5015 15.0553 18.2114 15.7443 18.7934C15.9877 18.9974 16.1818 19.1524 16.3677 19.2667C15.8072 19.3292 14.8722 19.3429 14.2324 18.8369ZM14.9323 14.3356C14.9323 14.2159 15.028 14.1208 15.1483 14.1208C15.1757 14.1208 15.2003 14.1261 15.2222 14.1343C15.2523 14.1452 15.2796 14.1616 15.3015 14.186C15.3398 14.2241 15.3616 14.2785 15.3616 14.3356C15.3616 14.4553 15.2659 14.5504 15.1457 14.5504C15.0254 14.5504 14.9323 14.4553 14.9323 14.3356ZM17.106 15.4508C16.9665 15.5079 16.8271 15.5568 16.6931 15.5623C16.4853 15.5731 16.2584 15.4888 16.1354 15.3854C15.944 15.225 15.8073 15.1353 15.7499 14.8551C15.7252 14.7354 15.7389 14.5505 15.7608 14.4444C15.81 14.2159 15.7553 14.0691 15.594 13.9358C15.4628 13.827 15.296 13.7971 15.1128 13.7971C15.0444 13.7971 14.9816 13.7671 14.9351 13.7427C14.8585 13.7046 14.7957 13.6094 14.8558 13.4925C14.8749 13.4544 14.9679 13.3619 14.9898 13.3456C15.2386 13.2041 15.5257 13.2504 15.7909 13.3565C16.037 13.4571 16.2229 13.6421 16.4908 13.9032C16.7643 14.2186 16.8135 14.3057 16.9693 14.5423C17.0924 14.7273 17.2045 14.9176 17.281 15.1353C17.3275 15.2713 17.2673 15.3828 17.106 15.4508Z"
        fill="currentColor"
      />
    </svg>
  );
}

function OpenAIIcon({ className, size = 20 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 26 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M23.7959 10.5549C24.3699 8.80106 24.1786 6.8559 23.2538 5.2615C21.8508 2.80613 19.0127 1.56251 16.2385 2.13649C15.0268 0.765309 13.241 0 11.3915 0C8.55351 0 6.06625 1.81761 5.17339 4.49619C3.35578 4.87885 1.79328 5.99492 0.868529 7.62121C-0.534539 10.0766 -0.21566 13.1378 1.66573 15.2424C1.09174 17.0281 1.31496 18.9414 2.23971 20.5358C3.64277 22.9912 6.4808 24.2667 9.25504 23.6608C10.4987 25.032 12.2525 25.8292 14.102 25.8292C16.94 25.8292 19.4273 24.0116 20.3201 21.333C22.1377 20.9503 23.7003 19.8343 24.625 18.208C26.0281 15.7526 25.7092 12.6595 23.7959 10.5549ZM14.102 24.1391C12.954 24.1391 11.8698 23.7565 11.0089 23.0231C11.0408 22.9912 11.1364 22.9593 11.1683 22.9274L16.3023 19.9618C16.5574 19.8024 16.7168 19.5473 16.7168 19.2284V11.9898L18.8852 13.2335C18.9171 13.2335 18.9171 13.2654 18.9171 13.2972V19.2922C18.949 21.9708 16.7806 24.1391 14.102 24.1391ZM3.70655 19.7067C3.13257 18.7182 2.94124 17.5702 3.13257 16.4541C3.16446 16.486 3.22823 16.5179 3.29201 16.5498L8.42596 19.5154C8.68106 19.6748 8.99994 19.6748 9.25504 19.5154L15.537 15.8802V18.3993C15.537 18.4312 15.537 18.4631 15.5051 18.4631L10.3073 21.4605C8.01141 22.7998 5.04584 22.0026 3.70655 19.7067ZM2.36726 8.48218C2.94124 7.49365 3.8341 6.76023 4.8864 6.34569V12.4682C4.8864 12.7552 5.04584 13.0421 5.30095 13.2016L11.5829 16.8368L9.41448 18.0804C9.38259 18.0804 9.35071 18.1123 9.35071 18.0804L4.15298 15.083C1.79328 13.7437 1.02797 10.7781 2.36726 8.48218ZM20.2245 12.6276L13.9426 8.99238L16.1109 7.74876C16.1428 7.74876 16.1747 7.71687 16.1747 7.74876L21.3724 10.7462C23.7003 12.0855 24.4656 15.0511 23.1263 17.347C22.5523 18.3355 21.6594 19.069 20.6071 19.4516V13.361C20.639 13.074 20.4796 12.787 20.2245 12.6276ZM22.361 9.37504C22.3291 9.34315 22.2653 9.31126 22.2015 9.27938L17.0676 6.3138C16.8125 6.15436 16.4936 6.15436 16.2385 6.3138L9.95658 9.94902V7.42988C9.95658 7.39799 9.95658 7.3661 9.98846 7.3661L15.1862 4.36864C17.514 3.02935 20.4477 3.82655 21.787 6.15436C22.361 7.111 22.5523 8.25896 22.361 9.37504ZM8.77673 13.8393L6.60835 12.5957C6.57646 12.5957 6.57646 12.5638 6.57646 12.5319V6.53702C6.57646 3.85843 8.74484 1.69006 11.4234 1.69006C12.5714 1.69006 13.6556 2.07271 14.5165 2.80613C14.4847 2.83802 14.4209 2.86991 14.3571 2.9018L9.22316 5.86737C8.96805 6.02681 8.80861 6.28191 8.80861 6.60079V13.8393H8.77673ZM9.95658 11.2883L12.7627 9.66203L15.5688 11.2883V14.509L12.7627 16.1353L9.95658 14.509V11.2883Z"
        fill="currentColor"
      />
    </svg>
  );
}

function AnthropicIcon({ className, size = 20 }: IconProps) {
  return (
    <svg
      width={size}
      height={(size * 21) / 30}
      viewBox="0 0 30 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M21.4705 0H16.9181L25.2157 20.9862H29.7681L21.4705 0ZM8.29763 0L0 20.9862H4.64925L6.36044 16.5953H15.0455L16.7244 20.9862H21.3737L13.076 0H8.29763ZM7.84562 12.6886L10.6868 5.32727L13.528 12.6886H7.84562Z"
        fill="currentColor"
        fillOpacity="0.9"
      />
    </svg>
  );
}

function MistralIcon({ className, size = 20 }: IconProps) {
  return (
    <svg
      width={size}
      height={(size * 21) / 29}
      viewBox="0 0 29 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M28.4898 1.77832C28.1848 1.62889 28.0535 1.91367 27.8751 2.05834C27.8141 2.10501 27.7625 2.16566 27.7109 2.22166C27.2652 2.69768 26.7444 3.01048 26.064 2.97308C25.0693 2.91704 24.22 3.22984 23.4693 3.99064C23.3097 3.05249 22.7796 2.4923 21.9725 2.13298C21.5503 1.94625 21.1233 1.75952 20.8276 1.35343C20.6212 1.06414 20.5649 0.742066 20.4617 0.424652C20.3959 0.233313 20.3303 0.0372085 20.1097 0.00452453C19.8704 -0.0327701 19.7766 0.167842 19.6827 0.335975C19.3074 1.02213 19.1619 1.77827 19.176 2.54373C19.2088 4.2661 19.9361 5.63826 21.3812 6.61381C21.5455 6.72585 21.5877 6.83778 21.5361 7.00126C21.4375 7.33732 21.3202 7.664 21.217 8.00006C21.1513 8.21482 21.0527 8.26148 20.8229 8.16804C20.0299 7.83675 19.3448 7.34659 18.7396 6.75387C17.712 5.75967 16.783 4.66281 15.6241 3.80396C15.3519 3.60325 15.0798 3.41662 14.7982 3.23916C13.6158 2.09102 14.9531 1.14811 15.2628 1.03617C15.5865 0.919471 15.3754 0.517991 14.329 0.522755C13.2827 0.527366 12.3255 0.877464 11.1056 1.34421C10.9273 1.41424 10.7396 1.46552 10.5472 1.50753C9.43989 1.29754 8.29031 1.25077 7.08915 1.38622C4.82755 1.63821 3.02117 2.7071 1.69332 4.53213C0.0980539 6.72585 -0.2773 9.21823 0.18253 11.8181C0.665823 14.5579 2.06401 16.8263 4.21301 18.6C6.44177 20.4389 9.00833 21.3398 11.9362 21.1671C13.7145 21.0644 15.6945 20.8264 17.9279 18.9361C18.4909 19.2162 19.0822 19.3281 20.0629 19.4121C20.8183 19.4821 21.5456 19.3748 22.1086 19.2582C22.9907 19.0714 22.9297 18.2546 22.6107 18.1053C20.0254 16.9011 20.593 17.3911 20.0769 16.9944C21.3907 15.4401 23.3708 13.8251 24.145 8.59278C24.2059 8.17742 24.1543 7.916 24.145 7.57994C24.1403 7.37461 24.1872 7.29531 24.4218 7.2719C25.0693 7.19721 25.698 7.0199 26.2752 6.70249C27.9502 5.7877 28.6259 4.28474 28.7854 2.48308C28.8089 2.20767 28.7807 1.92289 28.4898 1.77832ZM13.8927 17.9932C11.3872 16.0236 10.172 15.3747 9.6699 15.4027C9.2007 15.4308 9.28518 15.9675 9.38835 16.3176C9.49629 16.663 9.63707 16.9011 9.83409 17.2044C9.97016 17.4051 10.0641 17.7038 9.69808 17.9279C8.89102 18.4273 7.48807 17.7598 7.42234 17.7272C5.78958 16.7656 4.42417 15.496 3.46225 13.7598C2.53322 12.0887 1.99367 10.2965 1.90449 8.38279C1.88102 7.92076 2.01709 7.75729 2.47692 7.67338C3.08218 7.56134 3.70625 7.53793 4.31152 7.62661C6.86876 8.00006 9.04584 9.14359 10.871 10.9546C11.9127 11.9861 12.7009 13.2184 13.5127 14.4226C14.376 15.7014 15.305 16.9197 16.4874 17.9185C16.905 18.2686 17.2381 18.5346 17.5572 18.7307C16.5954 18.838 14.9907 18.8614 13.8927 17.9932ZM15.0939 10.2685C15.0939 10.0631 15.2581 9.89978 15.4647 9.89978C15.5116 9.89978 15.5538 9.909 15.5913 9.92299C15.643 9.94174 15.6899 9.96976 15.7274 10.0117C15.7931 10.0771 15.8306 10.1704 15.8306 10.2684C15.8306 10.4738 15.6664 10.6371 15.46 10.6371C15.2536 10.6371 15.0939 10.4739 15.0939 10.2685ZM18.8241 12.1822C18.5848 12.2802 18.3456 12.3641 18.1156 12.3735C17.759 12.3922 17.3696 12.2474 17.1585 12.0701C16.8301 11.7947 16.5954 11.6407 16.4969 11.16C16.4547 10.9546 16.4781 10.6372 16.5157 10.4552C16.6001 10.0631 16.5063 9.8111 16.2295 9.58232C16.0042 9.39559 15.718 9.34431 15.4036 9.34431C15.2863 9.34431 15.1785 9.29293 15.0987 9.25092C14.9673 9.1856 14.8594 9.02223 14.9626 8.82152C14.9954 8.75625 15.155 8.59749 15.1926 8.56952C15.6196 8.32675 16.1122 8.40615 16.5674 8.58817C16.9897 8.76086 17.3087 9.07828 17.7685 9.52632C18.2377 10.0677 18.3221 10.2172 18.5896 10.6232C18.8008 10.9406 18.9932 11.2673 19.1245 11.6407C19.2043 11.8741 19.101 12.0655 18.8241 12.1822Z"
        fill="#4D6BFE"
      />
    </svg>
  );
}

function MidjourneyIcon({ className, size = 20 }: IconProps) {
  return (
    <svg
      width={size}
      height={(size * 26) / 31}
      viewBox="0 0 31 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M0.408655 25.4302C1.29549 25.4302 2.62575 23.5679 4.17772 23.3018C5.06456 23.3018 5.72969 25.1642 7.94679 25.4302C9.49876 25.4302 10.1639 23.5679 11.7159 23.5679C13.2678 23.5679 13.933 25.4302 15.4849 25.4302C17.0369 25.4302 17.702 23.5679 19.254 23.5679C20.806 23.5679 21.4711 25.4302 23.0231 25.4302C24.575 25.4302 25.2401 23.5679 26.7921 23.5679C28.3441 23.5679 29.0092 25.4302 30.5612 25.4302"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.4416 23.5766L2.42617 21.6344L28.5879 19.9494C26.5305 21.8207 23.8877 23.3372 21.2139 24.5787"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.8421 3.54289C17.294 4.90419 23.5196 11.4801 25.6392 18.5482C24.4774 18.0915 23.6083 17.6259 21.9765 18.0427C20.3979 12.3004 17.5734 6.81533 12.8421 3.54289Z"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.56327 0.398924C10.2656 2.83773 18.0876 9.62649 19.5242 18.6678C12.9483 16.0162 7.94213 17.4307 4.45685 19.5813C9.77345 12.8235 7.38785 5.13908 4.56327 0.398924Z"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MetaIcon({ className, size = 20 }: IconProps) {
  return (
    <svg
      width={size}
      height={(size * 191) / 288}
      viewBox="0 0 288 191"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M31.06 126c0 11 2.41 19.41 5.56 24.51A19 19 0 0 0 53.19 160c8.1 0 15.51-2 29.79-21.76 11.44-15.83 24.92-38 34-52l15.36-23.6c10.67-16.39 23-34.61 37.18-47C181.07 5.6 193.54 0 206.09 0c21.07 0 41.14 12.21 56.5 35.11C279.4 60.19 287.59 91.78 287.59 124.38c0 19.38-3.82 33.62-10.32 44.87C271 180.13 258.72 191 238.13 191V160c17.63 0 22-16.2 22-34.74 0-26.42-6.16-55.74-19.73-76.69-9.63-14.86-22.11-23.94-35.84-23.94-14.85 0-26.8 11.2-40.23 31.17-7.14 10.61-14.47 23.54-22.7 38.13l-9.06 16c-18.2 32.27-22.81 39.62-31.91 51.75C84.74 183 71.12 191 53.19 191c-21.27 0-34.72-9.21-43-23.09C3.34 156.6 0 141.76 0 124.85Z"
        fill="currentColor"
      />
      <path
        d="M24.49 37.3C38.73 15.35 59.28 0 82.85 0c13.65 0 27.22 4 41.39 15.61 15.5 12.65 32 33.48 52.63 67.81l7.39 12.32c17.84 29.72 28 45 33.93 52.22 7.64 9.26 13 12 19.94 12 17.63 0 22-16.2 22-34.74l27.4-.86c0 19.38-3.82 33.62-10.32 44.87C271 180.13 258.72 191 238.13 191c-12.8 0-24.14-2.78-36.68-14.61-9.64-9.08-20.91-25.21-29.58-39.71L146.08 93.6c-12.94-21.62-24.81-37.74-31.68-45C107 40.71 97.51 31.23 82.35 31.23c-12.27 0-22.69 8.61-31.41 21.78Z"
        fill="currentColor"
      />
      <path
        d="M82.35 31.23c-12.27 0-22.69 8.61-31.41 21.78C38.61 71.62 31.06 99.34 31.06 126c0 11 2.41 19.41 5.56 24.51L10.14 167.91C3.34 156.6 0 141.76 0 124.85 0 94.1 8.44 62.05 24.49 37.3 38.73 15.35 59.28 0 82.85 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

function GeminiIcon({ className, size = 20 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M16 8.016A8.522 8.522 0 0 0 8.016 16h-.032A8.521 8.521 0 0 0 0 8.016v-.032A8.521 8.521 0 0 0 7.984 0h.032A8.522 8.522 0 0 0 16 7.984v.032z"
        fill="currentColor"
      />
    </svg>
  );
}

function GroqIcon({ className, size = 20 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 26 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M2.47592 9.44521L12.9657 24.753H17.6284L7.1374 9.44521H2.47592ZM7.13382 17.9472L2.46995 24.753H7.1362L9.46634 21.3507L7.13382 17.9472ZM18.695 1.07622L10.6332 12.8401L12.9657 16.2448L23.3612 1.07622H18.695ZM19.5394 8.35547V24.753H23.3612V2.77858L19.5394 8.35547Z"
        fill="currentColor"
      />
    </svg>
  );
}

const providerLogos = [
  { alt: "Groq", Icon: GroqIcon },
  { alt: "Meta", Icon: MetaIcon },
  { alt: "OpenAI", Icon: OpenAIIcon },
  { alt: "Anthropic", Icon: AnthropicIcon },
  { alt: "Gemini", Icon: GeminiIcon },
  { alt: "Mistral", Icon: MistralIcon },
  { alt: "Midjourney", Icon: MidjourneyIcon },
];

function LandscapeBg({
  light,
  dark,
}: {
  light: string;
  dark: string;
}) {
  return (
    <>
      <img
        src={light}
        alt=""
        className="absolute inset-0 size-full object-cover dark:hidden"
      />
      <img
        src={dark}
        alt=""
        className="absolute inset-0 hidden size-full object-cover dark:block"
      />
    </>
  );
}

function ApiVisual() {
  return (
    <div className="relative flex h-full flex-col items-center justify-center px-4 pt-8 pb-6 md:px-8">
      <div className="relative w-full max-w-md">
        <div className="relative rounded-xl border border-black/5 bg-white/90 px-5 py-4 font-mono shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-linear-to-b dark:from-black/70 dark:to-black/50 dark:backdrop-blur-md">
          <div className="mb-3 flex gap-1.5">
            <span className="size-1.5 rounded-full bg-red-400 dark:bg-white/25" />
            <span className="size-1.5 rounded-full bg-amber-400 dark:bg-white/25" />
            <span className="size-1.5 rounded-full bg-green-500 dark:bg-white/25" />
          </div>
          <div className="mb-3 h-px w-full bg-neutral-200 dark:bg-white/10" />
          <pre className="text-xs leading-normal tracking-tight whitespace-pre-wrap text-neutral-600 dark:text-white/85">
            <span className="text-purple-500 dark:text-purple-300">const</span>
            {" response = "}
            <span className="text-purple-500 dark:text-purple-300">await</span>
            {" "}
            <span className="text-blue-500 dark:text-blue-300">fetch</span>
            {"("}
            <span className="text-lime-700 dark:text-lime-300">
              &quot;https://api.respan.ai/v1/chat/completions&quot;
            </span>
            {", {\n  method: "}
            <span className="text-lime-700 dark:text-lime-300">
              &quot;POST&quot;
            </span>
            {",\n  headers: {\n    "}
            <span className="text-lime-700 dark:text-lime-300">
              &quot;Content-Type&quot;
            </span>
            {": "}
            <span className="text-lime-700 dark:text-lime-300">
              &quot;application/json&quot;
            </span>
            {",\n    "}
            <span className="text-lime-700 dark:text-lime-300">
              &quot;Authorization&quot;
            </span>
            {": "}
            <span className="text-lime-700 dark:text-lime-300">
              &quot;Bearer rspn_live_xxxxxxxxx&quot;
            </span>
            {"\n  },\n  body: "}
            <span className="text-blue-500 dark:text-blue-300">
              JSON.stringify
            </span>
            {"({\n    model: "}
            <span className="relative inline-block bg-lime-300/30 px-0.5 text-lime-700 dark:bg-lime-300/10 dark:text-lime-300">
              &quot;openai/gpt-4o&quot;
              <span className="pointer-events-none absolute top-1/2 left-full z-20 ml-2.5 -translate-y-1/2 rounded-md border border-white/10 bg-neutral-900 px-2 py-1.5 text-xs font-medium tracking-tight whitespace-nowrap text-lime-300 shadow-lg">
                &quot;anthropic/claude-3-5-sonnet&quot;
              </span>
            </span>
            {"\n    messages: [{\n      role: "}
            <span className="text-lime-700 dark:text-lime-300">
              &quot;user&quot;
            </span>
            {",\n      content: "}
            <span className="text-lime-700 dark:text-lime-300">
              &quot;Summarize this customer support conversation.&quot;
            </span>
            {"\n    }]\n  })\n})"}
          </pre>
        </div>
      </div>

      {/* Faded logo row */}
      <div
        className="relative z-10 mt-8 flex w-full max-w-md items-center justify-center gap-2.5"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 18%, black 82%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 18%, black 82%, transparent 100%)",
        }}
      >
        {providerLogos.map(({ alt, Icon }) => (
          <div
            key={alt}
            className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-white/80 text-neutral-800 shadow-xs backdrop-blur-md dark:border-white/10 dark:bg-black/30 dark:text-white"
          >
            <Icon size={20} />
          </div>
        ))}
      </div>
    </div>
  );
}

function DashedConnector({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "h-7 w-px shrink-0 border-l border-dashed border-white/35",
        className,
      )}
      aria-hidden
    />
  );
}

function ProviderCard({
  name,
  icon,
  trailing,
}: {
  name: string;
  icon: React.ReactNode;
  trailing: React.ReactNode;
}) {
  return (
    <div className="relative z-10 flex w-60 items-center justify-between rounded-xl bg-black/40 py-1.5 pr-2.5 pl-1.5 shadow-lg backdrop-blur-sm">
      <div className="flex items-center gap-2.5">
        <div className="flex size-7 items-center justify-center rounded-md bg-white/10 p-px">
          <div className="flex size-full items-center justify-center rounded-md bg-black/25 text-white">
            {icon}
          </div>
        </div>
        <span className="text-xs font-medium tracking-tight text-white">
          {name}
        </span>
      </div>
      {trailing}
    </div>
  );
}

function FailoverVisual() {
  return (
    <div className="relative flex h-full items-center justify-center px-4 py-6">
      <div className="relative flex flex-col items-center">
        <ProviderCard
          name="gpt-5.5"
          icon={<OpenAIIcon size={15} />}
          trailing={
            <span className="rounded border border-red-400/25 bg-red-400/10 px-2.5 py-0.5 text-xs font-medium tracking-tight text-red-400">
              Down
            </span>
          }
        />

        <DashedConnector />

        <div className="relative flex items-center justify-center">
          <div className="relative z-10 flex size-11 items-center justify-center rounded-lg bg-neutral-950 text-white shadow-lg">
            <RelayLogoIcon size={26} />
          </div>
          <div className="absolute top-1/2 left-full ml-2.5 flex -translate-y-1/2 items-center gap-1 rounded-full border border-white/10 bg-white/25 py-1 pr-2.5 pl-2 shadow-lg backdrop-blur-md">
            <SwapArrowsIcon className="text-white" size={12} />
            <span className="text-xs font-medium tracking-tight whitespace-nowrap text-white">
              Rerouting request sent...
            </span>
          </div>
        </div>

        <DashedConnector />

        <ProviderCard
          name="claude-sonnet-4"
          icon={<AnthropicIcon size={15} />}
          trailing={<XCircleIcon size={18} className="text-white/30" />}
        />

        <DashedConnector />

        <ProviderCard
          name="deepseek-chat"
          icon={<DeepSeekIcon size={20} />}
          trailing={<CheckCircleIcon size={18} className="text-white" />}
        />
      </div>
    </div>
  );
}

function TracingVisual() {
  const rows = [
    {
      status: "Success",
      statusClass: "text-lime-300",
      path: "POST/chat",
      model: "gpt-4o",
      latency: "1.23s",
      time: "10:42:13.812",
    },
    {
      status: "Success",
      statusClass: "text-lime-300",
      path: "POST/chat",
      model: "claude-4",
      latency: "0.91s",
      time: "10:42:12.104",
    },
    {
      status: "Retry",
      statusClass: "text-red-300/70",
      path: "POST/chat",
      model: "gpt-4o",
      latency: "2.40s",
      time: "10:42:10.552",
    },
  ];

  return (
    <div className="relative flex h-full items-center justify-center px-4 py-8">
      <div className="absolute top-10 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/10 bg-neutral-900 py-1 pr-3 pl-1 shadow-lg">
        <span className="flex size-5 items-center justify-center rounded-full bg-white/5">
          <span className="size-1.5 rounded-full bg-sky-400" />
        </span>
        <span className="text-xs font-medium text-white">Auto tracing....</span>
      </div>

      <div className="w-full max-w-lg overflow-hidden rounded-xl border border-white/10 bg-neutral-900/95 shadow-xl backdrop-blur-sm">
        {rows.map((row, i) => (
          <div
            key={row.time + i}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 text-xs",
              i !== rows.length - 1 && "border-b border-white/10",
            )}
          >
            <span
              className={cn(
                "rounded-md border border-white/10 bg-black/40 px-2 py-0.5 font-medium",
                row.statusClass,
              )}
            >
              {row.status}
            </span>
            <span className="w-16 shrink-0 font-medium text-white">
              {row.path}
            </span>
            <span className="hidden flex-1 font-medium text-white sm:block">
              {row.model}
            </span>
            <span className="w-10 shrink-0 text-right text-white">
              {row.latency}
            </span>
            <span className="hidden w-20 shrink-0 text-right text-white/40 md:block">
              {row.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeatureVisual({
  visual,
  imageLight,
  imageDark,
}: {
  visual: "api" | "failover" | "tracing";
  imageLight: string;
  imageDark: string;
}) {
  return (
    <div className="relative h-112 w-full overflow-hidden rounded-lg md:h-135">
      <LandscapeBg light={imageLight} dark={imageDark} />
      {visual === "api" && <ApiVisual />}
      {visual === "failover" && <FailoverVisual />}
      {visual === "tracing" && <TracingVisual />}
    </div>
  );
}

function BookCallButton() {
  return (
    <button
      type="button"
      className="flex shrink-0 cursor-pointer items-center gap-2.5 rounded-lg bg-neutral-950 py-1 pr-1 pl-3.5 text-sm font-medium tracking-tight text-white transition-transform duration-200 active:scale-98 dark:bg-white dark:text-black"
    >
      Book a free call
      <span className="flex size-8 items-center justify-center rounded-md bg-white text-black dark:bg-black dark:text-white">
        <DotMatrixIcon size={20} />
      </span>
    </button>
  );
}

// Figma texture alphas (8px squares / 24px pitch @1x → 4px / 12px @0.5 render scale).
// 51 appears ~2× as often as the others.
const DOT_ALPHA_LEVELS = [26, 51, 51, 102, 153, 204, 255] as const;

function SquareDotsTexture({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;

    const hash = (x: number, y: number) => {
      const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      return n - Math.floor(n);
    };

    const drawDarkDots = (width: number, height: number) => {
      // Matches Figma texture at bg-size 600 (0.5 of 1200 source): 4px squares, 12px pitch.
      const pitch = 12;
      const size = 4;
      const offset = (pitch - size) / 2;

      // Soft ellipse ≈ Figma mask-master (1465×227), brightest near top-center.
      const cx = width / 2;
      const cy = height * 0.2;
      const rx = width * 0.48;
      const ry = height * 1.05;
      const layerOpacity = 0.3;

      for (let col = 0; col * pitch < width + pitch; col++) {
        for (let row = 0; row * pitch < height + pitch; row++) {
          const x = col * pitch + offset;
          const y = row * pitch + offset;
          const nx = (x + size / 2 - cx) / rx;
          const ny = (y + size / 2 - cy) / ry;
          const d = Math.sqrt(nx * nx + ny * ny);
          if (d >= 1) continue;

          // Soft blur-like falloff (mask SVG uses a heavy gaussian blur).
          const mask = Math.pow(1 - d, 2.2);
          const level =
            DOT_ALPHA_LEVELS[
              Math.floor(hash(col, row) * DOT_ALPHA_LEVELS.length)
            ];
          const alpha = (level / 255) * mask * layerOpacity;
          if (alpha < 0.01) continue;

          ctx.fillStyle = `rgba(255,255,255,${alpha})`;
          ctx.fillRect(x, y, size, size);
        }
      }
    };

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (width === 0 || height === 0) return;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains("dark");
      if (isDark) {
        drawDarkDots(width, height);
      }
    };

    const onTheme = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };

    draw();
    const ro = new ResizeObserver(onTheme);
    ro.observe(container);

    const mo = new MutationObserver(onTheme);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn(
        "pointer-events-none relative h-25 w-full overflow-hidden opacity-0 dark:opacity-100",
        className,
      )}
      aria-hidden
    >
      <canvas
        ref={canvasRef}
        className="block size-full dark:mix-blend-plus-lighter"
      />
    </div>
  );
}

function StickyNav({ activeId }: { activeId: string }) {
  return (
    <nav className="flex flex-col gap-5">
      {navItems.map((item) => {
        const active = activeId === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={cn(
              "flex items-center gap-3 text-sm font-medium tracking-tight transition-colors",
              active
                ? "text-neutral-950 dark:text-white"
                : "text-neutral-400 dark:text-white/40",
            )}
          >
            <span className="font-mono tracking-tighter">{item.index}</span>
            <span>{item.label}</span>
            <ChevronIcon
              className={cn(
                "size-4 transition-opacity",
                active ? "opacity-100" : "opacity-0",
              )}
            />
          </a>
        );
      })}
    </nav>
  );
}

export default function MultiLevelFeaturesWithIllustrations() {
  const [activeId, setActiveId] = useState<string>(navItems[0].id);

  useEffect(() => {
    const ids = navItems.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: 0.1 },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative w-full bg-white text-black dark:bg-black dark:text-white">
      <div className="relative mx-auto w-full max-w-7xl border-x border-neutral-200 dark:border-neutral-900">
        <SquareDotsTexture />
        <div className="relative px-10 pb-10 md:px-20 ">
          <h2 className="max-w-3xl text-4xl leading-tight tracking-tighter text-balance md:text-5xl">
            <span className="text-neutral-950 dark:text-white">
              Relay simplifies your AI infrastructure,{" "}
            </span>
            <span className="text-neutral-400 dark:text-white/50">
              with one single connection.
            </span>
          </h2>
        </div>

        <div className="border-t border-neutral-200 dark:border-neutral-900">
          <div className="flex flex-col gap-10 px-10 py-10 lg:flex-row lg:items-start lg:gap-14 md:px-20 md:py-10">
            <div className="w-full shrink-0 lg:sticky lg:top-24 lg:w-56 lg:w-64">
              <StickyNav activeId={activeId} />
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-16 md:gap-20">
              {features.map((feature) => (
                <article
                  key={feature.id}
                  id={feature.id}
                  className="scroll-mt-28"
                >
                  <FeatureVisual
                    visual={feature.visual}
                    imageLight={feature.imageLight}
                    imageDark={feature.imageDark}
                  />
                  <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="max-w-xl">
                      <h3 className="text-xl tracking-tight text-neutral-950 dark:text-white">
                        {feature.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed tracking-tight text-neutral-500 dark:text-white/40">
                        {feature.description}
                      </p>
                    </div>
                    <BorderBeam className="px-7 py-2 shadow-sm dark:shadow-white/20">Hello</BorderBeam>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="h-10 border-t border-neutral-200 dark:border-neutral-900" />
      </div>
    </section>
  );
}
