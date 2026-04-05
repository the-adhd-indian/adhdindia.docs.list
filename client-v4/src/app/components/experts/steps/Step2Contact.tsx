export default function Step2Contact({ data, onChange }: any) {
  const fields = [
    {
      key: "phone",
      label: "Phone / Contact Number",
      placeholder: "9820123456",
      hint: "Also mention if it's the doctor's number or reception.",
      icon: "bx-phone",
    },
    {
      key: "platform",
      label: "Online Platform",
      placeholder: "Google Meet, Zoom, Practo...",
      hint: "What platform do they use for online consultations?",
      icon: "bx-video",
    },
    {
      key: "address",
      label: "Address",
      placeholder: "123, Example Street, Mumbai",
      hint: "Write down the address. Mention the hospital name if applicable.",
      icon: "bx-map",
      textarea: true,
    },
    {
      key: "website",
      label: "Website",
      placeholder: "https://example.com",
      icon: "bx-globe",
    },
    {
      key: "email",
      label: "Email",
      placeholder: "doctor@example.com",
      icon: "bx-envelope",
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h3 className="text-lg font-extrabold text-[#1E1E3A] dark:text-white mb-0.5">
          Contact Details
        </h3>
        <p className="text-[13.5px] text-[#676781] dark:text-gray-400">
          How can patients reach this expert?
        </p>
      </div>

      {fields.map((field) => (
        <div key={field.key} className="flex flex-col gap-1.5">
          <label className="flex items-center gap-1.5 text-[13px] font-bold text-[#1E1E3A] dark:text-white">
            <i className={`bx ${field.icon} text-[#8370FE]`} />
            {field.label}
          </label>
          {field.hint && (
            <p className="text-[12px] text-[#9898A6] dark:text-gray-500">
              {field.hint}
            </p>
          )}
          {field.textarea ? (
            <textarea
              rows={3}
              placeholder={field.placeholder}
              value={data[field.key] || ""}
              onChange={(e) => onChange({ [field.key]: e.target.value })}
              className="w-full px-4 py-2.5 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-xl text-[14px] text-[#1E1E3A] dark:text-white placeholder-[#9898A6] focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all resize-none"
            />
          ) : (
            <input
              type="text"
              placeholder={field.placeholder}
              value={data[field.key] || ""}
              onChange={(e) => onChange({ [field.key]: e.target.value })}
              className="w-full px-4 py-2.5 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-xl text-[14px] text-[#1E1E3A] dark:text-white placeholder-[#9898A6] focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all"
            />
          )}
        </div>
      ))}
    </div>
  );
}
