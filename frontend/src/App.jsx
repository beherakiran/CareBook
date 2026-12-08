import { Button } from "@/components/ui/button"

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50">
      <div className="rounded-xl bg-white p-8 shadow-sm text-center space-y-4">
        <h1 className="text-3xl font-bold text-slate-900">
          Welcome to CareBook
        </h1>

        <p className="text-slate-600">
          Your healthcare appointment booking platform.
        </p>

        <Button>Book an Appointment</Button>
      </div>
    </div>
  )
}

export default App;