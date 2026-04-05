const RadioGroup = ({
  name,
  value,
  onChange,
  options,
  vertical = false,
}: any) => (
  <div className={`flex gap-2 ${vertical ? "flex-col" : "flex-wrap"}`}>
    {options.map((o: any) => (
      <label
        key={o.value}
        className={`flex items-center gap-2 cursor-pointer px-3.5 py-2 rounded-xl border-2 transition-all text-[13px] font-semibold ${
          value === o.value
            ? "border-[#8370FE] bg-[#F4F3FF] dark:bg-[#8370FE]/15 text-[#8370FE]"
            : "border-[#E8E6FF] dark:border-white/15 text-[#676781] dark:text-gray-400 hover:border-[#8370FE]/40"
        }`}
      >
        <input
          type="radio"
          name={name}
          value={o.value}
          checked={value === o.value}
          onChange={(e) => onChange(e.target.value)}
          className="hidden"
        />
        {o.label}
      </label>
    ))}
  </div>
);

export default function Step4ADHDInfo({ data, onChange }: any) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="text-lg font-extrabold text-[#1E1E3A] dark:text-white mb-0.5">
          ADHD Specific Info
        </h3>
        <p className="text-[13.5px] text-[#676781] dark:text-gray-400">
          This helps people find the right expert
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
          Do they do ADHD diagnoses? *
        </label>
        <RadioGroup
          name="diagnosis_type"
          value={data.diagnosis_type}
          onChange={(v: string) => onChange({ diagnosis_type: v })}
          vertical
          options={[
            {
              value: "standardised",
              label: "✅ Yes, they conduct standardised tests",
            },
            {
              value: "provisional",
              label: "📋 Yes, but only provisional diagnosis",
            },
            { value: "none", label: "❌ No, they don't do ADHD diagnosis" },
            { value: "unknown", label: "🤷 I don't know" },
          ]}
        />
      </div>

      {data.diagnosis_type === "standardised" && (
        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
            Diagnosis Fee
          </label>
          <input
            type="text"
            placeholder="e.g. ₹2000"
            value={data.diagnosis_fee || ""}
            onChange={(e) => onChange({ diagnosis_fee: e.target.value })}
            className="w-full px-4 py-2.5 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-xl text-[14px] text-[#1E1E3A] dark:text-white placeholder-[#9898A6] focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all"
          />
        </div>
      )}

      <div className="flex flex-col gap-2">
        <label className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
          Do they prescribe stimulant medication? *
        </label>
        <RadioGroup
          name="stimulants_type"
          value={data.stimulants_type}
          onChange={(v: string) => onChange({ stimulants_type: v })}
          vertical
          options={[
            { value: "online", label: "💊 Yes, and they prescribe online" },
            {
              value: "inperson_only",
              label: "🏥 Yes, but only on in-person visits",
            },
            { value: "no", label: "❌ No, they don't prescribe stimulants" },
            { value: "unknown", label: "🤷 I don't know" },
          ]}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
          Do they accept previous diagnoses? *
        </label>
        <RadioGroup
          name="prev_diagnosis_type"
          value={data.prev_diagnosis_type}
          onChange={(v: string) => onChange({ prev_diagnosis_type: v })}
          vertical
          options={[
            {
              value: "all",
              label: "✅ Yes, they accept all previous ADHD diagnoses",
            },
            {
              value: "standardised_only",
              label: "📋 Yes, but only standardised test reports",
            },
            {
              value: "no",
              label: "❌ No, they don't accept previous diagnosis",
            },
            { value: "unknown", label: "🤷 I don't know" },
          ]}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
          Are they an adult ADHD specialist? *
        </label>
        <RadioGroup
          name="is_adult_specialist"
          value={data.is_adult_specialist}
          onChange={(v: string) => onChange({ is_adult_specialist: v })}
          options={[
            { value: "yes", label: "✅ Yes" },
            { value: "no", label: "❌ No" },
            { value: "unknown", label: "🤷 Don't know" },
          ]}
        />
      </div>
    </div>
  );
}
