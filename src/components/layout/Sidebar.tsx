import { BrandLogo } from "@/components/layout/BrandLogo";
import { SidebarNavLinks } from "@/components/layout/SidebarNavLinks";

export function Sidebar() {
  return (
    <aside className="hidden lg:flex lg:w-72 lg:shrink-0 lg:flex-col border-r border-border bg-surface">
      <div className="flex h-16 items-center border-b border-border px-6">
        <BrandLogo showTagline />
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-5">
        <SidebarNavLinks />
      </div>

      <div className="border-t border-border p-4">
        <div className="rounded-xl bg-surface-subtle border border-border p-3.5 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-navy-900">
              Jalur Lengkap: Pre-A1 — C2
            </span>
            <span className="rounded-full bg-accent-50 px-2 py-0.5 text-[10px] font-semibold text-accent-700">
              Aktif
            </span>
          </div>
          <p className="text-xs leading-relaxed text-ink-secondary">
            Target harian 30 menit. Bahasa pengantar awal menggunakan Bahasa Indonesia.
          </p>
        </div>
      </div>
    </aside>
  );
}
