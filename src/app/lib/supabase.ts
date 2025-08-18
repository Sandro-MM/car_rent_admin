// src/lib/supabase-client.ts
"use client";

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;


export function getSupabaseClient(remember: boolean) {
    const storage =
        typeof window === "undefined"
            ? undefined
            : remember
                ? window.localStorage
                : window.sessionStorage;

    return createClient(supabaseUrl, supabaseKey, {
        auth: {
            persistSession: true,
            autoRefreshToken: true,
            storage, // localStorage or sessionStorage or undefined on server
        },
    });
}
