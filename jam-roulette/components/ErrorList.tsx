type ErrorListProps = {
  errors: string[];
  devDetails?: Record<string, unknown>[];
};

const isDev = process.env.NODE_ENV === "development";

export function ErrorList({ errors, devDetails }: ErrorListProps) {
  if (errors.length === 0) return null;

  return (
    <div
      role="alert"
      className="mt-8 w-full max-w-3xl rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
    >
      <p className="font-medium text-red-200">
        {errors.length === 1 ? "Error" : `${errors.length} errors`}
      </p>
      <ul className="mt-2 list-inside list-disc space-y-1">
        {errors.map((error, index) => (
          <li key={`${index}-${error}`}>{error}</li>
        ))}
      </ul>

      {isDev && devDetails && devDetails.length > 0 && (
        <div className="mt-4 border-t border-red-500/20 pt-4">
          <p className="font-medium text-red-200">Developer details</p>
          <pre className="mt-2 max-h-96 overflow-auto rounded bg-black/50 p-3 font-mono text-xs leading-relaxed text-red-200/90 whitespace-pre-wrap break-words">
            {devDetails
              .map((detail) => JSON.stringify(detail, null, 2))
              .join("\n\n")}
          </pre>
        </div>
      )}
    </div>
  );
}
