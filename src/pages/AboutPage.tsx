
const aboutPageText = {
  title: "About",
  description: "FutureForge is a structured React project designed for scalable application development.",
};

export function AboutPage() {
  return (
    <section>
      <h1 className="text-4xl font-bold">{aboutPageText.title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-600">
        {aboutPageText.description}
      </p>
    </section>
  )
}
