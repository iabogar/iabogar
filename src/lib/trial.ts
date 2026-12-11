// ============================================
// SISTEMA DE TRIALS Y LÍMITES DE IA
// IAbogados · 2026
// ============================================

export const DIAS_TRIAL = 14;

export const LIMITES_POR_PLAN: Record<string, number> = {
  FREE: 5,
  PRO: 100,
  EMPRESARIAL: 500,
  BUFETE: 2000,
};

/**
 * Calcula la fecha de expiración del trial (14 días desde ahora)
 */
export function calcularTrialEnds(): string {
  const fecha = new Date();
  fecha.setDate(fecha.getDate() + DIAS_TRIAL);
  return fecha.toISOString();
}

/**
 * Verifica si un usuario tiene un trial activo
 * NOTA: plan_trial es INTEGER (0 o 1) en SQLite
 */
export function tieneTrialActivo(abogado: any): boolean {
  if (!abogado.plan_trial || abogado.plan_trial === 0) return false;
  if (!abogado.trial_ends_at) return false;
  return new Date(abogado.trial_ends_at) > new Date();
}

/**
 * Devuelve los días restantes del trial
 */
export function diasRestantesTrial(abogado: any): number {
  if (!tieneTrialActivo(abogado)) return 0;
  const ahora = new Date();
  const fin = new Date(abogado.trial_ends_at);
  const diff = fin.getTime() - ahora.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

/**
 * Obtiene el plan_id efectivo del usuario (considerando trial)
 * Si tiene trial activo → devuelve 'PRO'
 * Si no → devuelve su plan_id real (o 'FREE' si no tiene)
 */
export function obtenerPlanEfectivo(abogado: any): string {
  if (tieneTrialActivo(abogado)) return 'PRO';
  return abogado.plan_id || 'FREE';
}

/**
 * Obtiene el límite de consultas IA efectivo según el plan
 */
export function obtenerLimiteIA(abogado: any): number {
  const plan = obtenerPlanEfectivo(abogado);
  return LIMITES_POR_PLAN[plan] ?? 5;
}

/**
 * Verifica si el trial ya venció y debe bajar a FREE
 */
export function trialVencido(abogado: any): boolean {
  if (!abogado.plan_trial || abogado.plan_trial === 0) return false;
  if (!abogado.trial_ends_at) return false;
  return new Date(abogado.trial_ends_at) <= new Date();
}