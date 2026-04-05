const professions = [
  { value: "psychiatrist", label: "Psychiatrist" },
  { value: "therapist", label: "Therapist" },
  { value: "psychologist", label: "Psychologist" },
  { value: "counselor", label: "Counselor" },
];

export default function Step1BasicInfo({ data, onChange }: any) {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h3 className="text-lg font-extrabold text-[#1E1E3A] dark:text-white mb-0.5">
          Basic Information
        </h3>
        <p className="text-[13.5px] text-[#676781] dark:text-gray-400">
          Tell us about the expert you're adding
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
          Your Name *
        </label>
        <input
          type="text"
          placeholder="How should we call you?"
          value={data.submitter_name}
          onChange={(e) => onChange({ submitter_name: e.target.value })}
          className="w-full px-4 py-2.5 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-xl text-[14px] text-[#1E1E3A] dark:text-white placeholder-[#9898A6] focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
          Name of the Doctor *
        </label>
        <p className="text-[12px] text-[#9898A6] dark:text-gray-500">
          Mention the name of the Doctor you're filling the details for.
        </p>
        <input
          type="text"
          placeholder="Dr. Jane Doe"
          value={data.name}
          onChange={(e) => onChange({ name: e.target.value })}
          className="w-full px-4 py-2.5 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-xl text-[14px] text-[#1E1E3A] dark:text-white placeholder-[#9898A6] focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
          Type of Professional *
        </label>
        <select
          value={data.profession}
          onChange={(e) => onChange({ profession: e.target.value })}
          className="w-full px-4 py-2.5 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-xl text-[14px] text-[#1E1E3A] dark:text-white focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all appearance-none cursor-pointer"
        >
          <option value="" disabled>
            Select profession
          </option>
          {professions.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
            City *
          </label>
          <input
            type="text"
            placeholder="Mumbai"
            value={data.city}
            onChange={(e) => onChange({ city: e.target.value })}
            className="w-full px-4 py-2.5 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-xl text-[14px] text-[#1E1E3A] dark:text-white placeholder-[#9898A6] focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
            State *
          </label>
          <input
            type="text"
            placeholder="Maharashtra"
            value={data.state}
            onChange={(e) => onChange({ state: e.target.value })}
            className="w-full px-4 py-2.5 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-xl text-[14px] text-[#1E1E3A] dark:text-white placeholder-[#9898A6] focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
          Mode of Consultation *
        </label>
        <div className="flex gap-3">
          {["online", "offline", "both"].map((m) => (
            <label
              key={m}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border-2 cursor-pointer transition-all text-[13.5px] font-semibold capitalize ${
                data.mode === m
                  ? "border-[#8370FE] bg-[#F4F3FF] dark:bg-[#8370FE]/15 text-[#8370FE]"
                  : "border-[#E8E6FF] dark:border-white/15 text-[#676781] dark:text-gray-400 hover:border-[#8370FE]/50"
              }`}
            >
              <input
                type="radio"
                name="mode"
                value={m}
                checked={data.mode === m}
                onChange={(e) => onChange({ mode: e.target.value })}
                className="hidden"
              />
              {m === "online" ? "🌐" : m === "offline" ? "🏥" : "🔄"} {m}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
