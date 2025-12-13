// tarea implementar .env
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://xmktagjyojqetfhnrxuu.supabase.co"
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhta3RhZ2p5b2pxZXRmaG5yeHV1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQwMjU4ODcsImV4cCI6MjA3OTYwMTg4N30.tcoEFHo276dden4xW9UAVl0yLvNbKXlAvv1-9a5VYN0"


export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);