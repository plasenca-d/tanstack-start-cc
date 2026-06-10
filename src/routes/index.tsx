import { SkillCard } from "#/components/skill-card";
import { getPokemonFn } from "#/server/pokemon";
import { createFileRoute, useRouter } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
  pendingComponent: () => {
    return <div className="p-14 text-center">Loading Pokemon...</div>;
  },
  pendingMinMs: 300,
  errorComponent: ({ error }) => {
    const router = useRouter();

    return (
      <div className="p-14">
        <p>Oops! {error.message}</p>
        <button
          className="p-3 bg-amber-400 rounded-2xl hover:bg-amber-500 transition-all"
          onClick={() => router.invalidate()}
        >
          Try Again
        </button>
      </div>
    );
  },
  loader: async () => {
    const data = await getPokemonFn();

    return data;
  },
  notFoundComponent: () => {
    return <div className="">Nothing Found</div>;
  },
});

function Home() {
  const data = Route.useLoaderData();

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6">Welcome to TanStack Start</h1>
      {
        <ul className="mt-6 list-none p-0 space-y-5">
          {data.results.map((pokemon: { name: string }) => (
            <li key={pokemon.name}>
              <SkillCard name={pokemon.name} />
            </li>
          ))}
        </ul>
      }

      {/*<ul className="flex flex-col gap-4">
        <li>
          <SkillCard name="TanStack Start" />
        </li>
        <li>
          <SkillCard name="TypeScript" />
        </li>
        <li>
          <SkillCard name="MongoDB" />
        </li>
      </ul>*/}
    </div>
  );
}
