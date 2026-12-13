"use client";

import React from "react";

import { MessageSkeleton, FileTransferSkeleton, TeamCollaborationSkeleton, TestimonialsIllustration } from "./feature-section-bento-skeletons";

export const cards = [
      {
        title: "Real time messaging",
        description: "Send and receive messages in real time with text.",
        skeleton: <MessageSkeleton />,
        className: "md:col-span-1 md:row-span-1",
      },
      {
        title: "Secure file sharing",
        description: "Share files securely with end-to-end encryption.",
        skeleton: (
          <FileTransferSkeleton className="mask-r-from-80% mask-l-from-80%" />
        ),
        className: "md:col-span-1 md:row-span-1",
      },
      {
        title: "Team collaboration",
        description: "Collaborate with your team in shared workspaces.",
        skeleton: <TeamCollaborationSkeleton />,
        className: "md:col-span-1 md:row-span-2",
      },
      {
        title: "Loved by developers",
        description: "Trusted by thousands of developers and teams worldwide.",
        skeleton: <TestimonialsIllustration />,
        className: "md:col-span-2 md:row-span-1",
      },
    ];
