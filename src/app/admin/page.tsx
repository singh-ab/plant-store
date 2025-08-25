import AddPlantForm from "../components/AddPlantForm";

export default function AdminPage() {
  return (
    <main className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-8">Add New Plant</h1>
      <AddPlantForm />
    </main>
  );
}
