#!/usr/bin/env bash
# Lokale test: maakt een verse database, past de migraties toe en draait de toegangstest.
# Vereist een lokale Postgres (PGHOST/PGPORT/PGUSER ingesteld).
set -e
cd "$(dirname "$0")/.."
dropdb --if-exists vgtest >/dev/null 2>&1 || true
createdb vgtest
psql -v ON_ERROR_STOP=1 -q -d vgtest -c "create extension if not exists pgcrypto" -f tests/00_supabase_mock.sql -f migrations/0001_schema.sql -f migrations/0002_toegang.sql -f migrations/0003_kader.sql -f migrations/0005_adviezen.sql -f migrations/0006_achtergrond.sql -f migrations/0007_beveiliging.sql -f migrations/0008_contactaanvragen.sql 2>&1 | grep -v NOTICE || true
psql -v ON_ERROR_STOP=1 -q -d vgtest -f tests/01_toegang_test.sql 2>&1 | grep -v -E "^ check|^-+$|^\s*$|^\(1 row\)|^ als|^ lever_opdracht_in|^ vraag_wijziging|^ beheer_profiel|^\s+$"

# Volledige keten t/m de nieuwste migratie (0010 en 0013 vragen Supabase-extensies en worden overgeslagen) + toegangstest 0025
dropdb --if-exists vgtest2 >/dev/null 2>&1 || true
createdb vgtest2
P="psql -v ON_ERROR_STOP=1 -q -d vgtest2"
$P -c "create extension if not exists pgcrypto" -f tests/00_supabase_mock.sql
$P <<'S'
create or replace function auth.jwt() returns jsonb language sql stable as $$ select coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb $$;
create schema if not exists storage;
create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
create table storage.objects (id uuid default gen_random_uuid(), bucket_id text, name text);
alter table storage.objects enable row level security;
grant usage on schema auth to authenticated, anon;
S
for f in migrations/*.sql; do case "$f" in *0010*|*0013*) continue;; esac; $P -f "$f" 2>&1 | grep -v NOTICE || true; done
$P -f tests/03_deelnemersomgeving_test.sql | grep -E "FOUT|van" || true
# Serverfunctie: deno test --no-check --allow-env tests/gesprek_test.ts
