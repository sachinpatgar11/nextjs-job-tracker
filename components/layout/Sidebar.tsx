"use client";

import { Suspense } from "react";
import SidebarContent from "./SidebarContent";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar(props: SidebarProps) {
  return (
    <Suspense
      fallback={
        <aside className="hidden w-64 shrink-0 border-r border-gray-200 bg-white lg:block dark:border-gray-800 dark:bg-gray-950" />
      }
    >
      <SidebarContent {...props} />
    </Suspense>
  );
}
