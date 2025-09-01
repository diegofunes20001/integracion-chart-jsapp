import { dashbord } from "./page/dashbord";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <h1 className="text-4xl font-bold text-center sm:text-left">
            Welcome to Next.js!
          </h1>
          <img
            src="/nextjs-logo.svg"
            alt="Next.js Logo"
            className="h-10 sm:h-14"
          />
        </div>
      </main>
     </div>
  )
}
