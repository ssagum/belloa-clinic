-- 예약 테이블에 알림 발송 여부 컬럼 추가
ALTER TABLE reservations 
ADD COLUMN IF NOT EXISTS notification_sent BOOLEAN DEFAULT FALSE;

-- 관리자 메모 컬럼 추가
ALTER TABLE reservations 
ADD COLUMN IF NOT EXISTS notes TEXT;

-- 인덱스 추가
CREATE INDEX IF NOT EXISTS idx_reservations_notification_sent ON reservations(notification_sent);
CREATE INDEX IF NOT EXISTS idx_reservations_created_at ON reservations(created_at);

-- 기존 예약들의 notification_sent를 false로 설정
UPDATE reservations 
SET notification_sent = FALSE 
WHERE notification_sent IS NULL;
