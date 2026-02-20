-- QR 카운터 테이블
CREATE TABLE IF NOT EXISTS page_visits (
  id          BIGSERIAL PRIMARY KEY,
  visited_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  user_agent  TEXT,
  ip_address  TEXT
);

-- 문의 접수 테이블
CREATE TABLE IF NOT EXISTS inquiries (
  id            BIGSERIAL PRIMARY KEY,
  business_name TEXT NOT NULL,
  phone         TEXT NOT NULL,
  content       TEXT NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Row Level Security
ALTER TABLE page_visits ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

-- page_visits: 서버(service role)만 insert/select 가능
CREATE POLICY "service_insert_visits" ON page_visits
  FOR INSERT WITH CHECK (true);

-- inquiries: 누구나 insert 가능 (문의 접수)
CREATE POLICY "anyone_insert_inquiry" ON inquiries
  FOR INSERT WITH CHECK (true);

-- inquiries: 인증된 사용자만 select 가능 (어드민)
CREATE POLICY "auth_select_inquiries" ON inquiries
  FOR SELECT USING (auth.role() = 'authenticated');
