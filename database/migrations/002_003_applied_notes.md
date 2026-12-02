# Migrasi tambahan yang sudah diterapkan di Supabase (proyek mcykfntuichbmqjznxdt)

- 002_revoke_rls_auto_enable_execute:
  `revoke execute on function public.rls_auto_enable() from public, anon, authenticated;`
- 003_stages_and_pillar: menambah nilai enum workflow_stage
  (visual, voice, animation, editing, render) dan kolom projects.content_pillar.
- 001_aimun_init.sql di folder ini adalah versi awal; di database sungguhan ditambah
  indeks untuk foreign key (stage_runs_stage_idx, jobs_stage_run_idx, dll.).
