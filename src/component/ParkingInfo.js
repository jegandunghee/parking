


const ParkingInfo = ({data}) => {
  // 총 주차대수
  const total = data.length;
  // 주차되어진 수 
  const spot = data.filter(item => item.car_num).length;
  // 빈자리 
  const empty = total - spot;
  return (
    <div>
      <p>총 주차면수 : {total}</p>
      <p>현재 주차 : {spot}</p>
      <p>잔여석 : {empty}</p>
    </div>

  )
}

export default ParkingInfo 