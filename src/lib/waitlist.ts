/**
 * LISTA DE ESPERA — conexión con Supabase.
 * Estos dos valores son públicos (van en la web para cualquiera). Lo que
 * nunca va aquí es la clave «service_role» ni la contraseña de la base de datos.
 * Si cambias de proyecto de Supabase, cambia solo estas dos líneas.
 */
export const WAITLIST = {
  supabaseUrl: 'https://xddjhsmftgebkhlvpcoe.supabase.co',
  publishableKey: 'sb_publishable_UugeFdAyODQLdhdkkz3PBA_J4U_Fjbr',
  /** Productos válidos: deben coincidir con la base de datos (supabase/lista-espera.sql) */
  productos: ['fisico', 'codigo', 'curso'] as const,
};
