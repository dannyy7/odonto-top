import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { createClient } from "@supabase/supabase-js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 1º tenta o .env do backend, 2º o do frontend (o dotenv não sobrescreve
// variáveis que já foram carregadas)
dotenv.config({ path: path.join(__dirname, ".env") });
dotenv.config({ path: path.join(__dirname, "../frontend/.env") });

const supabaseUrl =
  process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

console.log("URL UTILIZADA PELO BACKEND:", supabaseUrl);

console.log("URL:", supabaseUrl);
console.log(
  "CHAVE:",
  supabaseServiceRoleKey
    ? `${supabaseServiceRoleKey.substring(0, 8)}...`
    : "NÃO ENCONTRADA"
);

if (!supabaseUrl || !supabaseServiceRoleKey) {
  throw new Error(
    "Faltam variáveis no .env: SUPABASE_URL (ou VITE_SUPABASE_URL) e SUPABASE_SERVICE_ROLE_KEY"
  );
}

export const supabaseAdmin = createClient(
  supabaseUrl,
  supabaseServiceRoleKey
);