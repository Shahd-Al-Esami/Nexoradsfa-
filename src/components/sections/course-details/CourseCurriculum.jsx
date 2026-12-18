const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0043FE]";

export default function CourseCurriculum({
  curriculum = [],
  videos = [],
  activeVideoId,
  onSelectVideo,
}) {
  return (
    <section className="rounded-3xl border border-[#102A56]/10 bg-white p-6 sm:p-8">
      <h2 className="text-xl font-extrabold text-[#102A56]">Curriculum</h2>

      {curriculum.length > 0 && (
        <ol className="mt-4 space-y-3">
          {curriculum.map((topic, index) => (
            <li
              key={topic}
              className="flex items-center justify-between rounded-2xl border border-slate-100 px-4 py-3.5 text-sm font-bold text-[#102A56]"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-7 place-items-center rounded-full bg-[#E6F0FF] text-xs font-extrabold text-[#0043FE]">
                  {index + 1}
                </span>
                <span>{topic}</span>
              </div>
              <span className="text-xs font-medium text-slate-400">Module</span>
            </li>
          ))}
        </ol>
      )}

      {videos.length > 0 && (
        <div className="mt-6 border-t border-slate-100 pt-6">
          <h3 className="text-base font-extrabold text-[#102A56]">
            Preview Lessons
          </h3>
          <div className="mt-3 space-y-2.5">
            {videos.map((video) => {
              const isActive = activeVideoId === video.id;
              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => onSelectVideo(video.id)}
                  className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-start text-sm transition ${
                    isActive
                      ? "border-[#0043FE] bg-[#E6F0FF]/70 font-bold text-[#0043FE]"
                      : "border-slate-200 bg-white font-semibold text-[#102A56] hover:border-[#0043FE]/40"
                  } ${focusRing}`}
                >
                  <span>{video.title}</span>
                  {video.duration && (
                    <span className="text-xs text-slate-500">
                      {video.duration}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}