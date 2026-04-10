-- Supabase SQL Editor için Tam Kurulum Scripti (Sıfırdan)

-- 1. UUID pgcrypto eklentisi (Opsiyonel ama genelde açıktır)
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. Kullanıcılar (Users) Tablosu
-- Supabase Authentication kullanıldığı için, genelde id alanı auth.users tablosuna referanslanır.
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT,
  gender TEXT,
  madhab TEXT,
  city TEXT,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  content_level TEXT DEFAULT 'beginner',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Görev Tamamlamaları (Task Completions)
CREATE TABLE IF NOT EXISTS task_completions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  task_id TEXT NOT NULL,
  category TEXT,
  date DATE,
  completed_at TIMESTAMPTZ DEFAULT NOW()
);

-- Streak'lerin doğru hesaplanabilmesi için aynı gün, aynı kullanıcının, aynı görevi iki kez kaydetmesini engeller:
-- (Hata alırsanız, CONSTRAINT zaten var demektir)
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'unique_task_per_day'
  ) THEN
    ALTER TABLE task_completions ADD CONSTRAINT unique_task_per_day UNIQUE (user_id, task_id, date);
  END IF;
END $$;

-- 4. Kullanıcı Rozetleri (User Badges)
CREATE TABLE IF NOT EXISTS user_badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  badge_id TEXT NOT NULL,
  unlocked_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Bağış Ziyaretleri (Donation Visits)
CREATE TABLE IF NOT EXISTS donation_visits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  date DATE DEFAULT CURRENT_DATE,
  UNIQUE(user_id, date)
);

-- 6. Ruh Hali Geçmişi (Mood Logs) - Opsiyonel Analizler İçin Kullanım
CREATE TABLE IF NOT EXISTS mood_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  mood TEXT NOT NULL,
  note TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- (Eski Mock test verilerini silmek isterseniz yorum satırlarını kaldırabilirsiniz)
-- DELETE FROM task_completions;
-- DELETE FROM user_badges;
-- DELETE FROM mood_logs;
