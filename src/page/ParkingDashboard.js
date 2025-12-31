import Clock from "../component/Clock"
import ParkingGrid from "../component/ParkingGrid";
import ParkingInfo from "../component/ParkingInfo"
import SystemControl from "../component/SystemControl";
import { useParking } from "../context/ParkingContext"

const ParkingDashboard = () => {

  const {parkingData} = useParking();

  return (
    <div className="dashboard">
      <h1>통합 주차장</h1>
      <Clock/>
      <SystemControl/>
      <ParkingInfo data = {parkingData}/>
      <ParkingGrid data = {parkingData}/>
    </div>
  )
}

export default ParkingDashboard