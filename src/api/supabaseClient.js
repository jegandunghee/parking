import { createClient } from '@supabase/supabase-js'
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseKey = process.env.REACT_APP_SUPABASE_KEY;


//KEY가 제대로 되었는지 확인
if(!supabaseUrl || !supabaseKey){
  console.error('환경변수 에러! env 설정 파일 확인');
}
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;