-- 30 dez 2026: o relógio semanal do Ativos.pt deixa de mandar a chave antiga (anon, um JWT), que acaba no início de 2027.
-- Vai a chave pública nova, no cabeçalho apikey (não é um JWT, por isso não pode ir em Authorization).
-- Pode correr-se mais do que uma vez: cron.schedule com o mesmo nome substitui a tarefa que existe.
select cron.schedule('precos-ativos-semanal', '0 6 * * 1', $tarefa$
  select net.http_post(
      url := 'https://jaszwfxzevyqtkhmjxci.supabase.co/functions/v1/precos-ativos',
      headers := '{"Content-Type":"application/json","apikey":"sb_publishable_BmJpfnjT4tseEx2NcLrQQw_0I-FFuMt"}'::jsonb,
      body := '{}'::jsonb,
      timeout_milliseconds := 30000
    );
$tarefa$);
