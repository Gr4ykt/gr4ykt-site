import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"

export default function Home() {
  return (
    <div className="min-h-dvh">
      <Header />

      <main className="pt-24 p-7">
        <h1 className="text-2xl font-bold">Hello world</h1>
      </main>

      <Footer />
    </div>
  )
}
