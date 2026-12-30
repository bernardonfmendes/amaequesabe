// Chaves novas da Supabase (as antigas, anon e service_role, acabam no início de 2027).
// A própria Supabase põe-nas ao alcance das funções, num JSON por nome; a que usamos chama-se "default".
const chaveNova = (nome: string): string => {
  try { const k = JSON.parse(Deno.env.get(nome) || "{}"); return String(k.default || Object.values(k)[0] || ""); } catch { return ""; }
};
/** Pública: vale o que as regras (RLS) deixarem a quem pede. */
export const CHAVE_PUBLICA = chaveNova("SUPABASE_PUBLISHABLE_KEYS");
/** Secreta: passa por cima das regras (RLS). Só no servidor, nunca no site nem numa resposta. */
export const CHAVE_SECRETA = chaveNova("SUPABASE_SECRET_KEYS");
