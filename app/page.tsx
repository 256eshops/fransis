import DataCollectionForm from "@/components/DataCollectionForm";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto mb-8 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Research Data Collection</h1>
        <Link href="/data" className="text-blue-600 hover:text-blue-800 font-medium">
          View Collected Data
        </Link>
      </div>
      <DataCollectionForm />
    </main>
  );
}
