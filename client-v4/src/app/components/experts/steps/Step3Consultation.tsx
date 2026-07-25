export default function Step3Consultation({ data, onChange, mode }: any) {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h3 className="text-lg font-extrabold text-[#1E1E3A] dark:text-white mb-0.5">
          Consultation Details
        </h3>
        <p className="text-[13.5px] text-[#676781] dark:text-gray-400">
          Help others know what to expect
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="flex items-center gap-1.5 text-[13px] font-bold text-[#1E1E3A] dark:text-white">
          <i className="bx bx-rupee text-[#8370FE]" />
          Consultation Fee
        </label>
        <input
          type="text"
          placeholder="e.g. ₹500 per session"
          value={data.fee || ""}
          onChange={(e) => onChange({ fee: e.target.value })}
          className="w-full px-4 py-2.5 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-xl text-[14px] text-[#1E1E3A] dark:text-white placeholder-[#9898A6] focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all"
        />
      </div>

      {(mode === "online" || mode === "both") && (
        <div className="flex flex-col gap-1.5">
          <label className="flex items-center gap-1.5 text-[13px] font-bold text-[#1E1E3A] dark:text-white">
            <i className="bx bx-video text-[#8370FE]" />
            Online Consultation Notes
          </label>
          <textarea
            rows={2}
            placeholder="Any notes about online consultations..."
            value={data.online_notes || ""}
            onChange={(e) => onChange({ online_notes: e.target.value })}
            className="w-full px-4 py-2.5 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-xl text-[14px] text-[#1E1E3A] dark:text-white placeholder-[#9898A6] focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all resize-none"
          />
        </div>
      )}

      {(mode === "offline" || mode === "both") && (
        <div className="flex flex-col gap-1.5">
          <label className="flex items-center gap-1.5 text-[13px] font-bold text-[#1E1E3A] dark:text-white">
            <i className="bx bx-hospital text-[#8370FE]" />
            In-Person Consultation Notes
          </label>
          <textarea
            rows={2}
            placeholder="Any notes about in-person visits..."
            value={data.inperson_notes || ""}
            onChange={(e) => onChange({ inperson_notes: e.target.value })}
            className="w-full px-4 py-2.5 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-xl text-[14px] text-[#1E1E3A] dark:text-white placeholder-[#9898A6] focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all resize-none"
          />
        </div>
      )}
    </div>
  );
}
