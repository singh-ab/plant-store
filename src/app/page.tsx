import PlantList from "./components/PlantList";

export default function Home() {
  return (
    <main className="min-h-screen mx-auto max-w-7xl p-6 sm:p-10">
      <h1 className="text-4xl font-bold text-center mb-8">
        Garden Gnome Plant Store
      </h1>
      <PlantList />
    </main>
  );
}
