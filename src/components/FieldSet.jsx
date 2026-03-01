export default function FieldSet({ label, children }) {
  return (
    <fieldset className="border border-violet-500/20 rounded-2xl px-6 py-5 mb-5 bg-white/2">
      {label && (
        <legend className="px-3 text-[11px] font-bold tracking-widest uppercase text-violet-400 font-mono">
          {label}
        </legend>
      )}
      <div className="flex flex-col justify-center self-start w-full">
        {children}
      </div>
    </fieldset>
  );
}
