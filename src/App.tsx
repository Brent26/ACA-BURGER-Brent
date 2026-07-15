import { useState } from 'react'
import './App.css'

function TopBread() {
  return (
    <div className="bg-amber-500 w-64 h-14 rounded-t-full flex items-center justify-center text-amber-900 font-bold tracking-wide shadow-lg border-b-4 border-amber-700">
      Top Bread
    </div>
  )
}

function Tomato({ label }: { label: string }) {
  return (
    <div className="bg-red-500 w-60 h-5 flex items-center justify-center text-white text-xs font-bold shadow-sm">
      {label}
    </div>
  )
}

function Meat({ label }: { label: string }) {
  return (
    <div className="bg-amber-900 w-56 h-10 flex items-center justify-center text-amber-200 text-sm font-bold shadow-md border-y-2 border-amber-950">
      {label}
    </div>
  )
}

function Lettuce({ label }: { label: string }) {
  return (
    <div className="bg-green-500 w-64 h-5 flex items-center justify-center text-green-900 text-xs font-bold shadow-sm">
      {label}
    </div>
  )
}

function BaseBread() {
  return (
    <div className="bg-amber-500 w-64 h-8 rounded-b-full flex items-center justify-center text-amber-900 font-bold tracking-wide shadow-lg border-t-4 border-amber-700">
      Base Bread
    </div>
  )
}


function App() {
  const [hasLettuce, setHasLettuce] = useState(true)
  const [hasTomato, setHasTomato] = useState(true)
  const [hasMeat, setHasMeat] = useState(true)

  return (
  <div className="bg-zinc-400 min-h-screen flex flex-col items-center py-10">

    <h1 className="text-4xl font-bold text-zinc-900 tracking-widest mb-8">BURGERS ON WHEELS</h1>

    {/* Burger Stack */}
    <div className="flex flex-col items-center gap-1">
      <TopBread />
      {hasTomato && <Tomato label="Plum Tomato" />}
      {hasMeat && <Meat label="Beef Patty" />}
      {hasLettuce && <Lettuce label="Roman Lettuce" />}
      <BaseBread />
    </div>

    {/* Controls */}
    <div className="flex gap-4 mt-8">
      <button onClick={() => setHasLettuce(!hasLettuce)} className="bg-zinc-900 text-white px-4 py-2 font-bold tracking-wide">
        {hasLettuce ? "Remove Lettuce" : "Add Lettuce"}
      </button>
      <button onClick={() => setHasTomato(!hasTomato)} className="bg-zinc-900 text-white px-4 py-2 font-bold tracking-wide">
        {hasTomato ? "Remove Tomato" : "Add Tomato"}
      </button>
      <button onClick={() => setHasMeat(!hasMeat)} className="bg-zinc-900 text-white px-4 py-2 font-bold tracking-wide">
        {hasMeat ? "Remove Meat" : "Add Meat"}
      </button>
    </div>

  </div>
)
}


export default App