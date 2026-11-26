import { ImageResponse } from "next/og";
import { getDeck, quote } from "@deck60/catalog";
import { decodeOwned, planPurchases } from "@deck60/engine";
import { siteConfig } from "@/lib/site";

/**
 * Share image for a plan: the "receipt" people post in Discord and Reddit.
 * /og/plan?deck=slug&own=code&budget=50
 */
export function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const deck = getDeck(sp.get("deck") ?? "");
  if (!deck) return new Response("Unknown deck", { status: 404 });
  const budget = Math.max(0, Math.min(10000, Number(sp.get("budget")) || 50));
  const plan = planPurchases({ deck, owned: decodeOwned(deck, sp.get("own")), budget, goal: "playable", price: quote });
  const buys = plan.lines.filter((l) => l.withinBudget).slice(0, 5);

  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: "flex", background: "#f8f2ed", padding: 56, fontFamily: "sans-serif", color: "#2b2d25" }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 30, fontWeight: 700, color: "#565a49" }}>{deck.name}</div>
            <div style={{ fontSize: 120, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>${plan.spend.toFixed(2)}</div>
            <div style={{ fontSize: 34, marginTop: 12 }}>
              {plan.ownedBefore} → {plan.ownedAfter} of {plan.deckSize} cards{plan.playableAfter ? " · playable" : ""}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 800 }}>
            <div style={{ width: 36, height: 36, borderRadius: 999, background: "#ff7e1b" }} />
            {siteConfig.name} · know what to buy next
          </div>
        </div>
        <div
          style={{
            width: 470,
            display: "flex",
            flexDirection: "column",
            background: "#fffaf7",
            border: "2px solid #c6c6b6",
            borderRadius: 18,
            padding: 28,
            gap: 14,
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 700, color: "#565a49" }}>Buy first, ${budget} budget</div>
          {buys.map((l) => (
            <div key={l.name} style={{ display: "flex", justifyContent: "space-between", fontSize: 28, borderBottom: "1px solid #d4d4c8", paddingBottom: 10 }}>
              <span style={{ display: "flex", maxWidth: 320 }}>
                {l.qty} {l.name}
              </span>
              <span style={{ fontWeight: 800 }}>${l.lineCost.toFixed(2)}</span>
            </div>
          ))}
          {buys.length === 0 ? <div style={{ fontSize: 28 }}>Nothing to buy: the list is complete.</div> : null}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
