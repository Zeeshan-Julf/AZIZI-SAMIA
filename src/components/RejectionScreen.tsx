import {PROPERTY_CONFIG} from '../config/property';

export function RejectionScreen() {
  const {propertyType, location} = PROPERTY_CONFIG;

  return (
    <main className="fixed inset-0 z-50 flex min-h-dvh w-full items-center justify-center overflow-hidden bg-white p-6 text-center select-none">
      <div className="mx-auto max-w-md space-y-4">
        <h1 className="text-balance text-[26px] font-bold leading-tight tracking-tight text-[#071e3d] sm:text-3xl">
          Thank You for Your Interest
        </h1>
        <p className="text-[16px] leading-relaxed text-[#334155]">
          This listing is exclusively for the advertised {propertyType} in {location}.
        </p>
        <p className="pt-1 text-[15px] leading-relaxed text-[#475569]">
          You may now close this page.
        </p>
      </div>
    </main>
  );
}
