import Image from "next/image";

export default function HomePage() {
  return (
    <div className="p-8 text-center">
      <h1 className="mb-4 text-3xl font-bold">Welcome to My Website</h1>
      <p className="mb-6">This is a simple Next.js structure example.</p>

      {/* Hero Image */}
      <div className="flex justify-center">
        <Image 
          src="/images/img5.jpg" 
          alt="Hero" 
          width={600} 
          height={400} 
          className="rounded-xl shadow-lg"
        />
      </div>
    </div>
  );
}
