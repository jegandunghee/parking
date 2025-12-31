import supapase from './supabaseClient';

/*
  총 주차면수, 현재 주차수, 잔여석 조회 
*/
export const getParkingInfo = async() => {
  //테이블의 모든 정보를 가져옴
  const {data, error} = await supapase
    .from ('parking_spots')
    .select('*')
    .order('spot_id', {ascending : true})

  if(error){
    throw new Error('테이블 정보 가져오기 에러:', error);
  }
  console.log(data);
  return data;
}

// 입차정보 업데이트 
export const enterParkingData = async (carNum, type) => {

  // 1. 빈자리 찾기 : 주차공간 확보
  // car_num : null , type 이 일치 
  const {data:spot, error:spot_error} = await supapase
  .from('parking_spots')
  .select('spot_id')
  //spot_type 이 전달받은 type과 같은지 비교
  .eq('spot_type', type)
  .is('car_num', null)
  .order('spot_id', {ascending : true})
  .limit(1);

  if(!spot || spot.length <= 0 || spot_error){
    throw new Error("주차공간이 없습니다");
  }
  //2. 공간이 있으면 업데이트 발생
  const targetID = spot[0].spot_id;  // 배정된 자리 id;
  const entryTime = new Date().toISOString;
  const {error} = await supapase
    .from('parking_spots')
    .update({car_num:carNum , entry_time:entryTime})
    .eq('spot_id', targetID)
    .select();

  if(error) throw new Error( error);

  return targetID;
}

// 출차 정보 업데이트 
export const exitParkingData = async (carNum) => {
  //1. 차량 찾기 
  const {data: spot} = await supapase
  .from ('parking_spots')
  .select('*')
  .eq('car_num', carNum)
  .single();// 한개만 가져오기 -> 배열이 아닌 타입으로 데이터가 가져와짐 (limit : 배열에서 갯수 제한)

  if(!spot) throw new Error('차량을 찾지 못했습니다.')

  //2. 주차된 차를 찾으면 
  //2-1 주차 시간 계산 : 현재시간 - 입차시간 
  const nowTime = new Date();
  const entryTime = new Date(spot.entry_time); //DB String -> Object
  // 현재 시간 - 입차시간 
  const diff = nowTime.getTime() -entryTime.getTime();
  // 몇시간 주차했는지 확인 
  // 1초 이상 : 1시간 
  const registerTime = Math.round(diff/(1000*60*60*9));

  return {entryTime:registerTime, spot_id:spot.spot_id};
}
  // 출차 확정 처리 
export const confirmExit = async (spotId) => {
  const {error} = await supapase
    .from('parking_spots')
    .update({car_num : null, entry_time:null, is_paid:false})
    .eq('spot_id',spotId)

    if(error) throw new Error('출차하지 못했습니다. 다시 시도해주세요')
}

// 차량 등록 업데이트 
export const registerCar = async (item) => {


  //1. 등록된 차량이 있는지 체크 
  const {data:exiting} = await supapase
    .from("registered")
    .select("*")
    .eq("car_num",item.carNum)
    .maybeSingle();

    if(exiting){
      throw new Error("이미 등록된 차량입니다");
    }
  //2. 없으면 등록 (1일권, 1달 정기권에 따라 endData 처리) insert
  const startDate = new Date();
  const endDate = new Date();

  if(item.type === 'VISITOR'){
    //1일권 등록
    endDate.setDate(endDate.getDate()+1);
  }else{
    //1달권 등록
    endDate.setMonth(endDate.getMonth()+1);
  }
  console.log('준비 뀼');
  const {error} = await supapase
    .from("registered")
    .insert({
      car_num:item.carNum,
      owner_name:item.ownerName,
      phone:item.phone,
      type:item.type,
      start_date:startDate.toISOString(),
      end_date:endDate.toISOString()
    });

    if(error) throw new Error(error);
}

// 등록 현황 조회
export const getRegisterList = async () => {
  const {data, error} = await supapase
  .from ('registered')
  .select('*')
  .order('created_at', {ascending:false} ) // 최신 등록 차량부터 보여지도록 설정
  
  if(error) throw new Error('등록차량 조회 실패');

  return data;
}