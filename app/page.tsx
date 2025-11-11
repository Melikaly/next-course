import { Metadata } from "next/types";

export default async function Home() {
  return (
    <main className="relative h-screen">
      <h1>Hello world</h1>
    </main>
  );
}

export async function generateMetadata(): Promise<Metadata>{
  const product = await fetch("");

  return {
     title: "product.title",
     description: "..."
  }
}

