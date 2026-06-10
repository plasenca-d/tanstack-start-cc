import { Heart } from "lucide-react";
import { useState } from "react";

type SkillCardProps = {
  name: string;
};

export const SkillCard = ({ name }: SkillCardProps) => {
  const [liked, setLiked] = useState<boolean>(false);
  const likes = liked ? 1 : 0;

  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Skill
          </p>
          <h2 className="mt-1 text-xl font-semibold text-slate-900">
            {name}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setLiked((c) => !c)}
          className={`flex items-center justify-center rounded-full p-2 transition-colors ${
            liked
              ? "bg-rose-50 text-rose-600 hover:bg-rose-100"
              : "bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          }`}
          aria-label={liked ? "Unlike" : "Like"}
        >
          <Heart
            fill={liked ? "currentColor" : "none"}
            size={18}
            strokeWidth={liked ? 2.5 : 2}
          />
        </button>
      </div>
      <p className="text-sm text-slate-500">
        {likes} {likes === 1 ? "like" : "likes"}
      </p>
    </article>
  );
};
