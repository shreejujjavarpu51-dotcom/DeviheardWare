import Image from "next/image";

/**
 * Branded loading screen shown briefly on a full page load.
 * Pure CSS: it fades itself out after ~1s, so content is never hidden
 * even if JavaScript fails. Skipped entirely for reduced-motion users.
 */
export function PageLoader() {
  return (
    <div
      className="page-loader pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-white"
      aria-hidden="true"
    >
      <div className="flex flex-col items-center">
        <Image src="/images/logo.webp" alt="" width={113} height={120} priority className="h-[120px] w-auto" />
        <div className="mt-6 h-1 w-40 overflow-hidden rounded-full bg-navy-100">
          <div className="h-full origin-left animate-loader-bar rounded-full bg-brand-red" />
        </div>
      </div>
    </div>
  );
}
