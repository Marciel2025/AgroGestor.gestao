/*
 * Conexão do AgroGestor Mais com o Supabase.
 * Use somente a Publishable Key neste arquivo.
 * Nunca coloque uma Secret Key ou service_role aqui.
 */

const AGRO_SUPABASE_URL = "https://sgpllbzjjytercvmrpwk.supabase.co";

const AGRO_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_1s9XegySZQJYkAkGYZ5C0w_gMjGJjCH";

if (!window.supabase || typeof window.supabase.createClient !== "function") {

    console.error("A biblioteca JavaScript do Supabase não foi carregada.");

} else {

    window.agroSupabase = window.supabase.createClient(
        AGRO_SUPABASE_URL,
        AGRO_SUPABASE_PUBLISHABLE_KEY
    );

}