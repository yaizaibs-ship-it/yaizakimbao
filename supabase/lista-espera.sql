-- =====================================================================
-- LISTA DE ESPERA · yaizakimbao.com/waitlist
-- Pegar TODO este archivo en Supabase → SQL Editor → Run (una sola vez).
--
-- Qué crea:
--  · inscritos: una fila por correo (sin duplicados), con preferencias.
--  · consentimientos: registro de cada consentimiento dado (no se borra).
--  · registrar_inscripcion(): la única forma de escribir desde la web.
--    Valida todo en el servidor y evita duplicados.
--  · darse_de_baja(): marca la baja sin revelar si el correo existe.
--  · Reglas RLS: la web pública no puede leer nada; solo el correo de
--    administración puede leer el panel.
--
-- Antes de ejecutarlo: cambia ADMIN_EMAIL (abajo) por el correo con el
-- que entrarás al panel.
-- =====================================================================

-- Correo autorizado a leer el panel de administración
-- (cámbialo si entras con otro correo)
create or replace function public.admin_email() returns text
language sql immutable as $$ select 'yaizaibs@gmail.com'::text $$;

-- ---------------------------------------------------------------------
-- TABLAS
-- ---------------------------------------------------------------------
create table if not exists public.inscritos (
  id                   uuid primary key default gen_random_uuid(),
  email                text not null check (char_length(email) between 3 and 254),
  email_normalizado    text generated always as (lower(btrim(email))) stored,
  nombre               text check (nombre is null or char_length(nombre) <= 100),
  productos            text[] not null
                         check (cardinality(productos) between 1 and 3
                                and productos <@ array['fisico','codigo','curso']::text[]),
  comentarios          text check (comentarios is null or char_length(comentarios) <= 1000),
  consentimiento       boolean not null default false,
  consentimiento_fecha timestamptz,
  origen               jsonb not null default '{}'::jsonb,
  baja                 boolean not null default false,
  creado_en            timestamptz not null default now(),
  actualizado_en       timestamptz not null default now(),
  constraint inscritos_email_unico unique (email_normalizado)
);

create table if not exists public.consentimientos (
  id                bigint generated always as identity primary key,
  email_normalizado text not null,
  texto_version     text not null,
  fecha             timestamptz not null default now(),
  origen            jsonb not null default '{}'::jsonb
);

-- ---------------------------------------------------------------------
-- SEGURIDAD (RLS)
-- Sin políticas para «anon»: la web pública no puede leer ni escribir
-- las tablas directamente. Solo puede llamar a las funciones de abajo.
-- ---------------------------------------------------------------------
alter table public.inscritos enable row level security;
alter table public.consentimientos enable row level security;

revoke all on public.inscritos from anon, authenticated;
revoke all on public.consentimientos from anon, authenticated;
grant select on public.inscritos to authenticated;
grant select on public.consentimientos to authenticated;

create policy "admin lee inscritos" on public.inscritos
  for select to authenticated
  using ((auth.jwt() ->> 'email') = public.admin_email());

create policy "admin lee consentimientos" on public.consentimientos
  for select to authenticated
  using ((auth.jwt() ->> 'email') = public.admin_email());

-- ---------------------------------------------------------------------
-- FUNCIÓN: alta o actualización de preferencias
-- Devuelve 'nuevo' o 'actualizado'. Si algo falla, lanza un error con
-- un código legible (email_invalido, producto_invalido…) que la web
-- traduce a un mensaje. La web solo muestra «éxito» si esto devuelve OK.
-- ---------------------------------------------------------------------
create or replace function public.registrar_inscripcion(
  p_email        text,
  p_nombre       text,
  p_productos    text[],
  p_comentarios  text,
  p_consentimiento boolean,
  p_origen       jsonb default '{}'::jsonb,
  p_trampa       text default null          -- campo trampa: debe llegar vacío
)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_email       text := lower(btrim(coalesce(p_email, '')));
  v_nombre      text := nullif(btrim(coalesce(p_nombre, '')), '');
  v_comentarios text := nullif(btrim(coalesce(p_comentarios, '')), '');
  v_productos   text[] := coalesce(p_productos, '{}');
  v_existia     boolean;
  v_recientes   int;
begin
  -- Anti-spam: un robot suele rellenar el campo oculto
  if coalesce(p_trampa, '') <> '' then
    raise exception 'spam';
  end if;

  -- Validación en el servidor (no basta con la del navegador)
  if char_length(v_email) > 254 or v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$' then
    raise exception 'email_invalido';
  end if;
  if not coalesce(p_consentimiento, false) then
    raise exception 'consentimiento_requerido';
  end if;
  if cardinality(v_productos) = 0 then
    raise exception 'producto_requerido';
  end if;
  if not (v_productos <@ array['fisico','codigo','curso']::text[]) then
    raise exception 'producto_invalido';
  end if;
  if v_nombre is not null and char_length(v_nombre) > 100 then
    raise exception 'nombre_largo';
  end if;
  if v_comentarios is not null and char_length(v_comentarios) > 1000 then
    raise exception 'comentario_largo';
  end if;

  -- Freno básico contra ráfagas: más de 300 altas en 10 minutos
  select count(*) into v_recientes
    from public.consentimientos
   where fecha > now() - interval '10 minutes';
  if v_recientes > 300 then
    raise exception 'demasiadas_peticiones';
  end if;

  select exists(select 1 from public.inscritos where email_normalizado = v_email)
    into v_existia;

  -- Sin duplicados: si el correo ya existe, se actualizan sus preferencias
  insert into public.inscritos as i
    (email, nombre, productos, comentarios, consentimiento, consentimiento_fecha, origen)
  values
    (v_email, v_nombre, v_productos, v_comentarios, true, now(), coalesce(p_origen, '{}'::jsonb))
  on conflict (email_normalizado) do update set
    productos            = excluded.productos,
    nombre               = coalesce(excluded.nombre, i.nombre),
    comentarios          = coalesce(excluded.comentarios, i.comentarios),
    consentimiento       = true,
    consentimiento_fecha = excluded.consentimiento_fecha,
    baja                 = false,
    actualizado_en       = now();

  insert into public.consentimientos (email_normalizado, texto_version, origen)
  values (v_email, 'lista-espera-v1', coalesce(p_origen, '{}'::jsonb));

  return case when v_existia then 'actualizado' else 'nuevo' end;
end;
$$;

-- ---------------------------------------------------------------------
-- FUNCIÓN: baja. Responde siempre «ok» para no revelar si el correo existe.
-- ---------------------------------------------------------------------
create or replace function public.darse_de_baja(p_email text)
returns text
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.inscritos
     set baja = true, actualizado_en = now()
   where email_normalizado = lower(btrim(coalesce(p_email, '')));
  return 'ok';
end;
$$;

-- Permisos: la web pública solo puede llamar a estas dos funciones
revoke all on function public.registrar_inscripcion(text, text, text[], text, boolean, jsonb, text) from public;
revoke all on function public.darse_de_baja(text) from public;
grant execute on function public.registrar_inscripcion(text, text, text[], text, boolean, jsonb, text) to anon, authenticated;
grant execute on function public.darse_de_baja(text) to anon, authenticated;


-- ---------------------------------------------------------------------
-- CONTADOR DE VISITAS (añadido después). Una fila por sesión de navegador,
-- sin datos personales: solo fecha, origen y utm_content. Solo el panel lo lee.
-- ---------------------------------------------------------------------
create table if not exists public.visitas (
  id        bigint generated always as identity primary key,
  fecha     timestamptz not null default now(),
  origen    text not null default 'directo',
  contenido text
);
alter table public.visitas enable row level security;
revoke all on public.visitas from anon, authenticated;
grant select on public.visitas to authenticated;
drop policy if exists "admin lee visitas" on public.visitas;
create policy "admin lee visitas" on public.visitas
  for select to authenticated
  using ((auth.jwt() ->> 'email') = public.admin_email());

create or replace function public.registrar_visita(p_origen text, p_contenido text default null)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.visitas (origen, contenido)
  values (left(coalesce(nullif(btrim(p_origen), ''), 'directo'), 80),
          left(nullif(btrim(coalesce(p_contenido, '')), ''), 120));
end;
$$;
revoke all on function public.registrar_visita(text, text) from public;
grant execute on function public.registrar_visita(text, text) to anon, authenticated;

-- ---------------------------------------------------------------------
-- PAÍS (obligatorio) E INSTAGRAM (opcional) — añadido después.
-- No borra ni cambia los datos existentes: las inscripciones anteriores
-- quedan con estas columnas vacías.
-- Se añade una versión nueva de registrar_inscripcion (con p_pais);
-- la versión anterior se mantiene para no romper páginas en caché.
-- ---------------------------------------------------------------------
alter table public.inscritos
  add column if not exists pais text check (pais is null or char_length(pais) between 2 and 60),
  add column if not exists instagram text check (instagram is null or instagram ~ '^[A-Za-z0-9._]{1,30}$');

-- (La función completa con p_pais y p_instagram es la que se ejecutó en Supabase el 6/12/2026:
--  valida país obligatorio, normaliza el usuario de Instagram quitando @ y el enlace,
--  y en caso de correo repetido actualiza país e Instagram.)
