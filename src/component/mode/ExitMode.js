import { useState } from "react";
import { useParking } from "../../context/ParkingContext";

const ExitMode = () => {
  const {fetchExitMode} = useParking();
    const [carnum, setCarnum] = useState('');
    const handleExit= (e) => {
      e.preventDefault();
      fetchExitMode(carnum)
    }
  
  return (
    <form className="exit-mode" onSubmit={handleExit}>
      <h3>차량 출차/정산</h3>
      <div>
      <input 
        placeholder="차량번호 (예 : 12가3456)"
        value={carnum}
        onChange={(e) => {setCarnum(e.target.value)}}
        type="text"  />

        <button type="submit">정산/출차</button>
      </div>

    </form>
  )
}

export default ExitMode