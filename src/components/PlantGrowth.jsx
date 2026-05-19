import { useState } from 'react'
import '../styles/PlantGrowth.css'

function PlantGrowth() {
  const plants = ['🌱', '🌿', '🪴', '🌳']
  const [growth, setGrowth] = useState(0)

  const growPlant = () => {
    if (growth < plants.length - 1) {
      setGrowth(growth + 1)
    }
  }

  return (
    <div className="plant-container">
      <h2>🌿 Plant Growth</h2>

      <div className="plant">
        {plants[growth]}
      </div>

      <button onClick={growPlant}>
        Complete Session
      </button>
    </div>
  )
}

export default PlantGrowth