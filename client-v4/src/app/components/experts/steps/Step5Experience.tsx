export default function Step5Experience({ data, onChange }: any) {
  const maxLen = 1000;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h3 className="text-lg font-extrabold text-[#1E1E3A] dark:text-white mb-0.5">
          Your Experience
        </h3>
        <p className="text-[13.5px] text-[#676781] dark:text-gray-400">
          Help others by sharing your experience with this expert
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
          How was your experience? *
        </label>
        <p className="text-[12px] text-[#9898A6] dark:text-gray-500 leading-relaxed">
          Share details — how friendly they were, their understanding of Adult
          ADHD, whether they recognise inattentive ADHD, their stance on
          stimulant medication, etc.
        </p>
        <textarea
          rows={7}
          placeholder="Tell us about your experience..."
          maxLength={maxLen}
          value={data.experience || ""}
          onChange={(e) => onChange({ experience: e.target.value })}
          className="w-full px-4 py-3 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-xl text-[14px] text-[#1E1E3A] dark:text-white placeholder-[#9898A6] focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all resize-none"
        />
        <div className="flex justify-end">
          <span
            className={`text-[12px] font-medium ${
              (data.experience?.length || 0) > maxLen * 0.9
                ? "text-amber-500"
                : "text-[#9898A6] dark:text-gray-500"
            }`}
          >
            {data.experience?.length || 0} / {maxLen}
          </span>
        </div>
      </div>

      {/* Summary */}
      <div className="bg-[#F4F3FF] dark:bg-[#8370FE]/10 border border-[#E0DCFF] dark:border-[#8370FE]/20 rounded-2xl p-4">
        <p className="text-[13px] font-bold text-[#8370FE] mb-2">
          📋 Before you submit
        </p>
        <ul className="text-[12.5px] text-[#676781] dark:text-gray-400 flex flex-col gap-1">
          <li>✓ All information will be reviewed by our team</li>
          <li>✓ Your experience will be submitted as the first review</li>
          <li>✓ The expert will be listed once approved</li>
        </ul>
      </div>
    </div>
  );
}
