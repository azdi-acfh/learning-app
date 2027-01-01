import { BrandLogo } from "@/components/layout/BrandLogo";
import { SidebarNavLinks } from "@/components/layout/SidebarNavLinks";

export function Sidebar() {
  return (
    <aside className="hidden lg:sticky lg:top-0 lg:self-start lg:flex lg:h-dvh lg:w-72 lg:shrink-0 lg:flex-col border-r border-border bg-surface">
      <div className="flex h-16 shrink-0 items-center border-b border-border px-6">
        <BrandLogo showTagline />
      </div>

      <div className="lp-sidebar-scroll flex-1 overflow-y-auto overscroll-contain px-4 py-5">
        <SidebarNavLinks />
      </div>
    </aside>
  );
}
