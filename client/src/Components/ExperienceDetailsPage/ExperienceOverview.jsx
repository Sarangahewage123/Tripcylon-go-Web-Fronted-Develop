export default function ExperienceOverview({ experience }) {
  return (
    <section>
      <h2 className="text-xl font-bold text-[#064333]">
        About This Experience
      </h2>

      <p className="mt-3 text-sm leading-6 text-slate-700">
        {experience.overview}
      </p>
    </section>
  );
}