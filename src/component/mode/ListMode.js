import { useEffect } from "react"
import { useParking } from "../../context/ParkingContext";

const ListMode = () => {
  const {registerData, fetchRegisterData} = useParking();
  //컴포넌트가 화면에 보여질 때 실행
  useEffect(() => {
    fetchRegisterData();
  },[])
  return (
    <div className="list-mode">
      {
        registerData.map((item) => {
          return(
            <div key={item.id}>
              <span>{item.car_num}</span>
              <span>{item.owner_name}</span>
              <span>{item.phone}</span>
              <span>{item.startDate}</span>
              <span>{item.endDate}</span>
              <span>{item.type}</span>
            </div>
          )
        })
      }
    </div>
  )
}

export default ListMode