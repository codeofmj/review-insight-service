const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

// Supabase 접속 정보 확인
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// 필수 정보가 누락된 경우 오류 방지를 위한 체크
if (!supabaseUrl || !supabaseServiceKey) {
  console.warn('주의: SUPABASE_URL 또는 SUPABASE_SERVICE_ROLE_KEY가 .env 파일에 설정되지 않았습니다.');
}

/**
 * Supabase 클라이언트 생성
 * 서버 환경에서 실행되므로 Service Role Key를 사용하여 모든 권한을 가집니다.
 */
const supabase = createClient(supabaseUrl, supabaseServiceKey);

module.exports = { supabase };
