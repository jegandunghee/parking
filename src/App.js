import ParkingProvider from "./context/ParkingContext"
import ParkingDashboard from "./page/ParkingDashboard"
import './App.css';

const App = () => {
  

  return (
    <ParkingProvider>
      <ParkingDashboard/>
    </ParkingProvider>
  )
}

export default App