import { createContext, useContext, useEffect, useState } from "react";
import { confirmExit, enterParkingData, exitParkingData, getParkingInfo,getRegisterList,registerCar } from "../api/parkingAPI";

// 1. context 먼저 만들어져야함 
const ParkingContext = createContext(null);
// 2. context를 이용할 범위 설정
const ParkingProvider = ({children}) => {
  // 주차장 지도 관리 state 
  const [parkingData, setParkingData] = useState([]);

  //등록 차량 리스트 관리 
  const [registerData, setRegisterData] = useState([]);

  // 주차장 지도 가져오기   (get)
  const fetchParkingData = async() => {
    try{
      const data = await getParkingInfo();
        setParkingData(data);
    }catch(e){console.error(e);}
  }

  //등록 차량 현황 
  const fetchRegisterData = async () => {
    try {
      const data = await getRegisterList();
      setRegisterData(data);
    } catch (error) {
      console.error(error);
    }
  }

  //입차 동작 함수
  const fetchEnterMode = async (carNum, type) => {
    try {
      //api에 있는 update 처리
      const targetID = await enterParkingData(carNum, type);
      const typeName = (type === 'PUBLIC' ? '공영' : '입주민')
      alert(`[${typeName} 입차 성공] ${targetID}에 주차되었습니당`);
      await fetchParkingData(); //주차 지도가 업데이트 되도록 설정 
    } catch (error) { console.error(error);}
  }
  //출차*정산 동작 함수
  const fetchExitMode = async (carNum) => {
    try {
      //api에 있는 update 처리
      const {entryTime, spot_id} = await exitParkingData(carNum)
      const result = window.confirm(`주차시간 : ${entryTime}분`);
      if(result){
        //확인버튼 : 출차 
        await confirmExit(spot_id);
        alert("안녕히가세요");
        await fetchParkingData();
      }
    } catch (error) { console.error(error);}
  }

  //차량등록 동작 함수
  const fetchRegisterMode = async (item) => {
    try {
      //api 값을 가져와서 처리 
      await registerCar(item)
    } catch (error) {
      console.error(error);
    }
  }

  //컴포넌트가 실행되는(화면에 보여지는) 시점에 함수 실행
  useEffect(() => {
    fetchParkingData();
  },[]);

  //value를 객체로 만들어서 보내기
  const value = {
    parkingData, // 입차
    registerData, // 차량 등록
    fetchEnterMode, // 입차 시스템 동작 함수 
    fetchExitMode, // 출차 시스템 동작 함수
    fetchRegisterMode,  //차량 등록 시스템 동작 함수
    fetchRegisterData // 등록 차량 현황 시스템 동작 함수
  }

  return(
    <ParkingContext.Provider value={value}>
      {/* 모든 컴포넌트에서 똑같은 작업을 하지 않도록, 
        효율적인 묶음 처리 : children  */}
      {children}
    </ParkingContext.Provider>
  )
}

export default ParkingProvider;

export const useParking = () => {
  return useContext(ParkingContext);
}