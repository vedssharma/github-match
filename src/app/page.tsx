import MultiStepForm from "@/components/form/MultiStepForm";

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="mb-3 text-4xl font-bold tracking-tight sm:text-5xl">
          GitHub Match
        </h1>
        <p className="mb-12 text-lg text-gray-500 dark:text-gray-400">
          Find open source projects that match your skills and interests.
          <br />
          Tell us about yourself, and we&apos;ll find your perfect first contribution.
        </p>
      </div>
      <MultiStepForm />
    </main>
  );
}
