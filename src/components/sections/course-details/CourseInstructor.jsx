export default function CourseInstructor({ instructor }) {
  const data =
    typeof instructor === "string"
      ? { name: instructor, role: "", experience: "", bio: "", avatar: "" }
      : instructor;

  if (!data?.name) return null;

  const initials = data.name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <section className="rounded-3xl border border-[#102A56]/10 bg-white p-6 sm:p-8">
      <h2 className="text-xl font-extrabold text-[#102A56]">Instructor</h2>
      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start">
        {data.avatar ? (
          <img
            src={data.avatar}
            alt={data.name}
            className="size-16 shrink-0 rounded-2xl object-cover border border-[#102A56]/10"
          />
        ) : (
          <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-[#E6F0FF] text-lg font-extrabold text-[#0043FE]">
            {initials}
          </div>
        )}
        <div>
          <h3 className="text-base font-extrabold text-[#102A56]">{data.name}</h3>
          {(data.role || data.experience) && (
            <p className="text-xs font-semibold text-[#0043FE]">
              {[data.role, data.experience].filter(Boolean).join(" • ")}
            </p>
          )}
          {data.bio && (
            <p className="mt-2 text-sm leading-6 text-slate-600">{data.bio}</p>
          )}
        </div>
      </div>
    </section>
  );
}