-- 예약 테이블 생성
CREATE TABLE IF NOT EXISTS reservations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_name VARCHAR(100) NOT NULL,
  user_email VARCHAR(255),
  user_gender VARCHAR(10),
  user_age_range VARCHAR(20),
  reservation_date DATE NOT NULL,
  reservation_time TIME NOT NULL,
  selected_items JSONB,
  total_amount INTEGER DEFAULT 0,
  event_title VARCHAR(255),
  program_title VARCHAR(255),
  reservation_type VARCHAR(20) DEFAULT 'event' CHECK (reservation_type IN ('event', 'program')),
  status VARCHAR(20) DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled', 'completed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- 같은 날짜, 시간에 중복 예약 방지
  UNIQUE(reservation_date, reservation_time)
);

-- 인덱스 생성
CREATE INDEX IF NOT EXISTS idx_reservations_date_time ON reservations(reservation_date, reservation_time);
CREATE INDEX IF NOT EXISTS idx_reservations_status ON reservations(status);
CREATE INDEX IF NOT EXISTS idx_reservations_type ON reservations(reservation_type);

-- RLS (Row Level Security) 활성화
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

-- 모든 사용자가 읽기 가능하도록 정책 생성
CREATE POLICY IF NOT EXISTS "Anyone can view reservations" ON reservations
  FOR SELECT USING (true);

-- 모든 사용자가 삽입 가능하도록 정책 생성
CREATE POLICY IF NOT EXISTS "Anyone can insert reservations" ON reservations
  FOR INSERT WITH CHECK (true);

-- 모든 사용자가 업데이트 가능하도록 정책 생성 (관리 목적)
CREATE POLICY IF NOT EXISTS "Anyone can update reservations" ON reservations
  FOR UPDATE USING (true);
