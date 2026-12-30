/* Configuração da ligação ao Supabase. Esta chave é pública por desenho (sb_publishable_…):
   a segurança está nas regras (RLS) da base de dados, definidas em supabase-schema.sql.
   Desde 30 dez 2026 é a chave nova: a antiga ("anon", começava por eyJ) acaba no início de 2027. */
window.BC_CONFIG = {
  SUPABASE_URL: 'https://jaszwfxzevyqtkhmjxci.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_BmJpfnjT4tseEx2NcLrQQw_0I-FFuMt'
};
