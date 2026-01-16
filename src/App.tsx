import { classInputs } from "./3_playground-classes";
import { twMerge } from "./2_tw-merge-config";

export const App = () => {
  const tokens = classInputs.flatMap(input => input.split(/\s+/));
  const merged = twMerge(classInputs);
  const mergedTokens = merged.split(/\s+/);

  return (
    <div className="min-h-screen px-4 py-8 sm:px-8">
      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold">Tailwind Merge Playground</h1>
          <p className="text-sm text-black/70">
            Edit <span className="font-medium">src/playground-classes.ts</span> for
            class strings and <span className="font-medium">src/tw-merge-config.ts</span>{" "}
            for merge rules.
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2 rounded-xl border border-black/10 bg-white/70 p-4">
            <div className="flex items-center justify-between text-sm font-medium">
              <span>Raw classes</span>
              <span className="text-black/60">{tokens.length} tokens</span>
            </div>
            <pre
              id="raw-output"
              data-empty={tokens.length > 0 ? "false" : "true"}
              className="min-h-30 whitespace-pre-wrap wrap-break-words text-xs text-black/80"
            >
              {classInputs.join("\n") || "No classes yet."}
            </pre>
          </div>

          <div className="space-y-2 rounded-xl border border-black/10 bg-white/70 p-4">
            <div className="flex items-center justify-between text-sm font-medium">
              <span>Merged output</span>
              <span className="text-black/60">{mergedTokens.length} merged</span>
            </div>
            <pre
              id="merged-output"
              data-empty={merged ? "false" : "true"}
              className="min-h-30 whitespace-pre-wrap wrap-break-words rounded-lg bg-black/90 p-3 text-xs text-emerald-200"
            >
              {merged || "No classes yet."}
            </pre>
          </div>
        </section>

        <section className="space-y-2">
          <div className="text-sm font-medium">Preview</div>
          <div className="rounded-xl border p-4 bg-white border-black/10">
            <div className={merged}>
              Preview block
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
