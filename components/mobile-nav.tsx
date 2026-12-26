"use client";

import { useEffect, useRef } from "react";
import type { NavSection } from "@/lib/content";
import { CloseIcon, MenuIcon } from "./icons";
import { SidebarNav } from "./sidebar-nav";

export function MobileNav({ sections }: { sections: NavSection[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = () => desktop.matches && dialog.current?.close();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label="Open navigation"
        aria-haspopup="dialog"
        className="grid size-10 place-items-center rounded-md text-xl text-ink transition-colors hover:bg-sunken active:bg-line"
      >
        <MenuIcon />
      </button>
      <dialog
        ref={dialog}
        aria-label="Navigation"
        onClick={(event) => event.target === event.currentTarget && close()}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(20rem,88vw)] max-w-none overflow-y-auto overscroll-contain border-l border-line bg-canvas text-ink"
      >
        <div className="p-4">
          <div className="mb-3 flex items-center justify-between pl-2.5">
            <p className="text-sm text-muted">Contents</p>
            <button
              type="button"
              onClick={close}
              aria-label="Close navigation"
              className="grid size-10 place-items-center rounded-md text-xl text-muted transition-colors hover:bg-sunken hover:text-ink"
            >
              <CloseIcon />
            </button>
          </div>
          <SidebarNav sections={sections} idPrefix="mobile" onNavigate={close} />
        </div>
      </dialog>
    </div>
  );
}
