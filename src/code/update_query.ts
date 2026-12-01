import type { AstroGlobal } from "astro";
import query_json from "../data/query.json";

export default function update_query(astro: AstroGlobal): Response | null {
    let map: Record<string, string> = query_json ?? {};
    let url = new URL(astro.url);
    let refresh = false;

    Object.entries(map).forEach(([k, v]) => {
      if (!url.searchParams.has(k)) {
        url.searchParams.append(k, v);
        refresh = true;
      }
    })

    if (refresh) {
      return astro.redirect(url.pathname + url.search);
    } return null;
}