type ProjectCardProps = {
  title: string;
  category: string;
  description: string;
  image: string;
  slug: string;
};

export default function ProjectCard({
  title,
  category,
  description,
  image,
  slug,
}: ProjectCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <a href={`/projects/${slug}`}>
        <div className="aspect-[4/3] overflow-hidden bg-slate-100">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>

        <div className="p-6">
          <span className="inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
            {category}
          </span>

          <h3 className="mt-4 text-xl font-bold text-blue-950">
            {title}
          </h3>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            {description}
          </p>

          <span className="mt-5 inline-flex items-center gap-2 font-bold text-blue-900">
            View Project <span aria-hidden="true">→</span>
          </span>
        </div>
      </a>
    </article>
  );
        }
