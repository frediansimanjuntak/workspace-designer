"use client";

import { useMemo, useState } from "react";
import {
  CATEGORIES,
  byCategory,
  byId,
  Product,
  Category,
} from "@/lib/catalog";
import Workspace from "@/components/Workspace";

type Selection = {
  desk?: string;
  chair?: string;
  laptop?: string;
  lamp?: string;
  plant?: string;
  monitor: string[];
  extra: string[];
};

const EMPTY: Selection = { monitor: [], extra: [] };

export default function Page() {
  const [tab, setTab] = useState<Category>("desk");
  const [sel, setSel] = useState<Selection>(EMPTY);
  const [cart, setCart] = useState(false);
  const [weeks, setWeeks] = useState(4);
  const [done, setDone] = useState(false);

  const pick = (cat: Category, id: string) => {
    setSel((s) => {
      if (cat === "monitor") {
        const has = s.monitor.includes(id);
        if (has) return { ...s, monitor: s.monitor.filter((x) => x !== id) };
        if (s.monitor.length >= 3)
          return { ...s, monitor: [...s.monitor.slice(1), id] };
        return { ...s, monitor: [...s.monitor, id] };
      }
      if (cat === "extra") {
        const has = s.extra.includes(id);
        return {
          ...s,
          extra: has ? s.extra.filter((x) => x !== id) : [...s.extra, id],
        };
      }
      const key = cat as keyof Selection;
      const isReq = cat === "desk" || cat === "chair";
      const cur = s[key] as string | undefined;
      return { ...s, [key]: cur === id && !isReq ? undefined : id };
    });
  };

  const isSelected = (cat: Category, id: string) => {
    if (cat === "monitor") return sel.monitor.includes(id);
    if (cat === "extra") return sel.extra.includes(id);
    return sel[cat as keyof Selection] === id;
  };

  const chosen = useMemo(() => {
    const list: Product[] = [];
    if (sel.desk) list.push(byId(sel.desk)!);
    if (sel.chair) list.push(byId(sel.chair)!);
    if (sel.laptop) list.push(byId(sel.laptop)!);
    if (sel.lamp) list.push(byId(sel.lamp)!);
    if (sel.plant) list.push(byId(sel.plant)!);
    sel.monitor.forEach((m) => list.push(byId(m)!));
    sel.extra.forEach((e) => list.push(byId(e)!));
    return list;
  }, [sel]);

  const weekly = chosen.reduce((s, p) => s + p.pricePerWeek, 0);
  const total = weekly * weeks;
  const ready = !!sel.desk && !!sel.chair;

  const sceneProps = {
    desk: sel.desk ? byId(sel.desk) : undefined,
    chair: sel.chair ? byId(sel.chair) : undefined,
    monitors: sel.monitor.map((m) => byId(m)!),
    laptop: sel.laptop ? byId(sel.laptop) : undefined,
    lamp: sel.lamp ? byId(sel.lamp) : undefined,
    plant: sel.plant ? byId(sel.plant) : undefined,
    extras: sel.extra.map((e) => byId(e)!),
  };

  return (
    <main className="min-h-screen bg-[#f3ead8] text-[#33291a] font-sans overflow-x-hidden">
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.4] mix-blend-multiply"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #cdbb97 1px, transparent 0)",
          backgroundSize: "22px 22px",
        }}
      />

      <header className="relative z-10 px-6 pt-7 pb-3 max-w-[1280px] mx-auto flex items-end justify-between flex-wrap gap-3">
        <div>
          <p className="text-[11px] tracking-[0.34em] uppercase text-[#a07b3f] font-semibold">
            monis.rent · Bali
          </p>
          <h1 className="font-serif text-4xl md:text-5xl leading-[0.95] mt-1 text-[#2c2114]">
            Design Your Workspace
          </h1>
          <p className="text-[#7c6644] mt-1.5 text-sm">
            Build it visually. Rent it for as long as you need. Delivered to
            your door.
          </p>
        </div>
        <button
          onClick={() => setCart(true)}
          className="group relative bg-[#2c2114] text-[#f3ead8] px-5 py-3 rounded-full text-sm font-semibold tracking-wide shadow-lg hover:scale-[1.03] active:scale-95 transition"
        >
          {chosen.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-[#d97742] text-white text-[11px] w-6 h-6 grid place-items-center rounded-full ring-2 ring-[#f3ead8]">
              {chosen.length}
            </span>
          )}
          ${weekly}/wk · Review →
        </button>
      </header>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 pb-16 grid lg:grid-cols-[1fr_400px] gap-5">
        <section className="relative rounded-3xl bg-[#fbf4e4] border border-[#dccba3] shadow-[0_20px_50px_-20px_rgba(80,60,30,.4)] overflow-hidden">
          <div className="absolute top-4 left-5 z-10">
            <p className="font-serif text-lg text-[#7c6644]">Your Setup</p>
            <p className="text-xs text-[#a89372]">
              {chosen.length === 0
                ? "Empty — start with a desk"
                : `${chosen.length} item${
                    chosen.length > 1 ? "s" : ""
                  } · live preview`}
            </p>
          </div>
          <Workspace {...sceneProps} />
          <div className="absolute bottom-4 right-5 text-right">
            <p className="text-xs text-[#a89372]">Weekly rental</p>
            <p className="font-serif text-3xl text-[#2c2114] leading-none">
              ${weekly}
            </p>
          </div>
        </section>

        <section className="rounded-3xl bg-[#fbf4e4] border border-[#dccba3] shadow-lg flex flex-col">
          <div className="flex flex-wrap gap-1.5 p-3 border-b border-[#e6d6b4]">
            {CATEGORIES.map((c) => {
              const filled =
                c.key === "monitor"
                  ? sel.monitor.length
                  : c.key === "extra"
                  ? sel.extra.length
                  : sel[c.key as keyof Selection]
                  ? 1
                  : 0;
              return (
                <button
                  key={c.key}
                  onClick={() => setTab(c.key)}
                  className={`px-3 py-2 rounded-full text-xs font-semibold transition relative ${
                    tab === c.key
                      ? "bg-[#2c2114] text-[#f3ead8]"
                      : "bg-[#efe2c4] text-[#7c6644] hover:bg-[#e7d6b2]"
                  }`}
                >
                  {c.label}
                  {c.required && !filled && (
                    <span className="ml-1 text-[#d97742]">•</span>
                  )}
                  {!!filled && (
                    <span
                      className={`ml-1.5 inline-grid place-items-center w-4 h-4 rounded-full text-[10px] ${
                        tab === c.key
                          ? "bg-[#d97742] text-white"
                          : "bg-[#2c2114] text-[#f3ead8]"
                      }`}
                    >
                      {filled}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-3 grid gap-2.5 overflow-y-auto max-h-[58vh]">
            {byCategory(tab).map((p) => {
              const on = isSelected(tab, p.id);
              return (
                <button
                  key={p.id}
                  onClick={() => pick(tab, p.id)}
                  className={`text-left rounded-2xl border p-3.5 transition group ${
                    on
                      ? "border-[#2c2114] bg-[#fff8ea] shadow-[inset_0_0_0_1px_#2c2114]"
                      : "border-[#e2d2ad] bg-[#f7eed8] hover:border-[#c9b687] hover:bg-[#fbf4e4]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <p className="font-semibold text-[15px] text-[#2c2114] flex items-center gap-2">
                        {p.name}
                        {on && (
                          <span className="text-[10px] bg-[#2c2114] text-[#f3ead8] px-2 py-0.5 rounded-full">
                            added
                          </span>
                        )}
                      </p>
                      <p className="text-[12px] text-[#8a7350] mt-1 leading-snug">
                        {p.blurb}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-serif text-lg text-[#2c2114] leading-none">
                        ${p.pricePerWeek}
                      </p>
                      <p className="text-[10px] text-[#a89372]">/week</p>
                    </div>
                  </div>
                </button>
              );
            })}
            {tab === "monitor" && (
              <p className="text-[11px] text-[#a89372] px-1">
                Add up to 3 monitors — they arrange automatically on the desk.
              </p>
            )}
          </div>

          <div className="p-3 border-t border-[#e6d6b4]">
            <button
              disabled={!ready}
              onClick={() => setCart(true)}
              className={`w-full py-3.5 rounded-full font-semibold text-sm transition ${
                ready
                  ? "bg-[#d97742] text-white hover:bg-[#c4652f] active:scale-[0.98] shadow-lg"
                  : "bg-[#e6d6b4] text-[#a89372] cursor-not-allowed"
              }`}
            >
              {ready
                ? `Ready to Rent — $${weekly}/week →`
                : "Pick a desk + chair to continue"}
            </button>
          </div>
        </section>
      </div>

      {cart && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setCart(false)}
          />
          <div className="relative w-full max-w-md bg-[#f7eed8] h-full overflow-y-auto shadow-2xl animate-[slide_.3s_ease]">
            <style>{`@keyframes slide{from{transform:translateX(100%)}to{transform:translateX(0)}}`}</style>
            <div className="p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-3xl text-[#2c2114]">
                  Your Setup
                </h2>
                <button
                  onClick={() => setCart(false)}
                  className="w-9 h-9 rounded-full bg-[#e6d6b4] text-[#7c6644] hover:bg-[#dcc69e]"
                >
                  ✕
                </button>
              </div>

              {done ? (
                <div className="mt-16 text-center">
                  <div className="text-6xl mb-4">🎉</div>
                  <h3 className="font-serif text-2xl text-[#2c2114]">
                    Setup reserved!
                  </h3>
                  <p className="text-sm text-[#8a7350] mt-2">
                    Our Bali team will deliver and assemble your {chosen.length}{" "}
                    items. Next-day delivery, setup &amp; pickup all included.
                  </p>
                  <button
                    onClick={() => {
                      setDone(false);
                      setCart(false);
                      setSel(EMPTY);
                    }}
                    className="mt-8 px-6 py-3 rounded-full bg-[#2c2114] text-[#f3ead8] text-sm font-semibold"
                  >
                    Build another
                  </button>
                </div>
              ) : (
                <>
                  {chosen.length === 0 ? (
                    <p className="text-[#8a7350] mt-10 text-center">
                      Nothing here yet. Go add a desk and chair to begin.
                    </p>
                  ) : (
                    <>
                      <div className="mt-6 space-y-1">
                        {chosen.map((p, i) => (
                          <div
                            key={p.id + i}
                            className="flex items-center justify-between py-2.5 border-b border-[#e6d6b4]"
                          >
                            <div>
                              <p className="text-sm font-semibold text-[#2c2114]">
                                {p.name}
                              </p>
                              <p className="text-[11px] text-[#a89372] capitalize">
                                {p.category}
                              </p>
                            </div>
                            <p className="text-sm font-serif text-[#2c2114]">
                              ${p.pricePerWeek}
                              <span className="text-[11px] text-[#a89372]">
                                /wk
                              </span>
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6">
                        <p className="text-xs font-semibold text-[#7c6644] mb-2 uppercase tracking-wide">
                          Rental duration
                        </p>
                        <div className="flex gap-2">
                          {[1, 4, 12, 26].map((w) => (
                            <button
                              key={w}
                              onClick={() => setWeeks(w)}
                              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition ${
                                weeks === w
                                  ? "bg-[#2c2114] text-[#f3ead8]"
                                  : "bg-[#e6d6b4] text-[#7c6644] hover:bg-[#dcc69e]"
                              }`}
                            >
                              {w === 1
                                ? "1 wk"
                                : w === 26
                                ? "6 mo"
                                : w === 12
                                ? "3 mo"
                                : "1 mo"}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 bg-[#fff8ea] rounded-2xl p-4 border border-[#e2d2ad]">
                        <div className="flex justify-between text-sm text-[#7c6644]">
                          <span>Weekly rate</span>
                          <span>${weekly}/wk</span>
                        </div>
                        <div className="flex justify-between text-sm text-[#7c6644] mt-1">
                          <span>
                            {weeks} week{weeks > 1 ? "s" : ""}
                          </span>
                          <span>×{weeks}</span>
                        </div>
                        <div className="flex justify-between items-end mt-3 pt-3 border-t border-[#e6d6b4]">
                          <span className="font-semibold text-[#2c2114]">
                            Total
                          </span>
                          <span className="font-serif text-3xl text-[#2c2114]">
                            ${total}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#a89372] mt-2">
                          Delivery, assembly &amp; pickup included. Cancel
                          anytime.
                        </p>
                      </div>

                      <button
                        disabled={!ready}
                        onClick={() => setDone(true)}
                        className={`w-full mt-5 py-4 rounded-full font-semibold transition ${
                          ready
                            ? "bg-[#d97742] text-white hover:bg-[#c4652f] active:scale-[0.98] shadow-lg"
                            : "bg-[#e6d6b4] text-[#a89372]"
                        }`}
                      >
                        {ready
                          ? `Rent this setup — $${total}`
                          : "Add a desk + chair first"}
                      </button>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
