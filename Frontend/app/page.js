import Link from 'next/link'

export default function Home() {

  return (

    <main className="min-h-screen bg-black text-white flex flex-col justify-center items-center">

      <h1 className="text-6xl font-bold mb-5">
        Lead Distribution Platform
      </h1>

      <p className="text-xl mb-10">
        Real-Time Provider Allocation System
      </p>

      <div className="flex gap-5">

        <Link href="/request-service">
          <button className="bg-white text-black px-6 py-3 rounded-xl">
            Request Service
          </button>
        </Link>

        <Link href="/dashboard">
          <button className="border border-white px-6 py-3 rounded-xl">
            Dashboard
          </button>
        </Link>

      </div>

    </main>

  )

}