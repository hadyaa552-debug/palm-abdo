"use client"
import React, { useState, useEffect, useRef, useCallback } from "react"

const PHONE = "+201116663367"
const WA = "https://wa.me/201116663367"
const WEB3_KEY = "48acd3d1-c542-416f-8690-c3ca9045ad6c"
const CC_EMAIL = "Hadysaad897@gmail.com"

/* ── Data ── */
const HIGHLIGHTS = [
  { val: "1,400", unit: "فدان", sub: "المساحة الكلية" },
  { val: "4.8", unit: "كم", sub: "واجهة شاطئية" },
  { val: "238", unit: "كيلو", sub: "رأس الحكمة" },
  { val: "84%", unit: "", sub: "مياه وخضرة" },
]

const AMENITIES = [
  { icon: "✈️", t: "مطار دولي", d: "وصول مباشر للمشروع" },
  { icon: "⚓", t: "مارينا دولية", d: "لليخوت والقوارب" },
  { icon: "🏙", t: "منطقة أعمال", d: "Central Business District" },
  { icon: "🚄", t: "نقل سريع", d: "Rapid Transit Network" },
  { icon: "🏪", t: "منطقة حرة", d: "Private Service Free Zone" },
  { icon: "🤖", t: "مدينة ذكية", d: "Smart City Infrastructure" },
  { icon: "🎭", t: "ترفيه ودايننج", d: "مطاعم ومناطق ترفيه" },
  { icon: "⚽", t: "نوادي رياضية", d: "Sports Clubs" },
  { icon: "🏨", t: "3 فنادق فاخرة", d: "Luxury Hotels" },
  { icon: "🌊", t: "95% إطلالة", d: "لاجونز أو بحر" },
]

const VILLAS = [
  { row: "الصف الأول", floor: "طابق واحد", beds: 7, land: "1,300", bua: "1,150", accent: "#0A4D68" },
  { row: "الصف الثاني", floor: "طابق واحد", beds: 6, land: "850", bua: "700", accent: "#0B6477" },
  { row: "الصف الثالث", floor: "طابقين", beds: 5, land: "750", bua: "700", accent: "#14919B" },
  { row: "الصف الرابع", floor: "طابقين", beds: 0, land: "770", bua: "515", accent: "#45B5AA" },
]

const UNITS = [
  { type: "Duo — توين هاوس", price: "44,000,000", tag: "" },
  { type: "Senior Chalet كبير", price: "32,500,000", tag: "" },
  { type: "Senior Chalet صغير", price: "27,500,000", tag: "" },
  { type: "Junior Chalet", price: "23,500,000", tag: "" },
  { type: "Beach Home — 1 غرفة", price: "11,700,000", tag: "أقل سعر" },
  { type: "Beach Home — 2 غرفة", price: "14,700,000", tag: "الأكثر طلباً" },
  { type: "Beach Home — 3 غرف", price: "21,900,000", tag: "" },
]

/* ── useInView hook ── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); ob.disconnect() } }, { threshold })
    ob.observe(el)
    return () => ob.disconnect()
  }, [threshold])
  return { ref, vis }
}

/* ── Reveal wrapper ── */
function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, vis } = useInView()
  return (
    <div ref={ref} className={className} style={{
      opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(32px)",
      transition: `all .7s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
    }}>{children}</div>
  )
}

/* ── Lead Form ── */
function LeadForm({ dark = false }: { dark?: boolean }) {
  const [form, setForm] = useState({ name: "", phone: "" })
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true)
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: WEB3_KEY, name: form.name, phone: form.phone, project: "Palm Hills Ras El Hekma", subject: "Lead — Palm Hills رأس الحكمة", cc: CC_EMAIL }),
      })
      if (res.ok) setSent(true); else setLoading(false)
    } catch { setLoading(false) }
  }

  if (sent) return (
    <div style={{ textAlign: "center", padding: "2rem 0" }}>
      <div style={{ fontSize: "2.5rem", marginBottom: 8 }}>✅</div>
      <p style={{ fontWeight: 700, color: dark ? "#fff" : "#1a1a1a", fontSize: "1rem" }}>تم الإرسال بنجاح</p>
      <p style={{ fontSize: ".78rem", color: dark ? "rgba(255,255,255,.4)" : "#888", marginTop: 6 }}>هنتواصل معاك خلال 24 ساعة</p>
    </div>
  )

  const bg = dark ? "rgba(255,255,255,.05)" : "#fff"
  const border = dark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.08)"
  const col = dark ? "#fff" : "#1a1a1a"
  const ph = dark ? "rgba(255,255,255,.25)" : "#aaa"

  return (
    <form onSubmit={submit}>
      <style>{`.fi-${dark ? "d" : "l"}::placeholder{color:${ph}}.fi-${dark ? "d" : "l"}:focus{border-color:#0A4D68!important}`}</style>
      {[{ p: "الاسم الكريم *", k: "name", t: "text" }, { p: "رقم الهاتف *", k: "phone", t: "tel" }].map(f => (
        <input key={f.k} className={`fi-${dark ? "d" : "l"}`} type={f.t} placeholder={f.p}
          value={(form as any)[f.k]} onChange={e => setForm({ ...form, [f.k]: e.target.value })} required
          style={{
            width: "100%", padding: "15px 18px", marginBottom: 10,
            background: bg, border: `1px solid ${border}`, borderRadius: 10,
            color: col, fontSize: ".88rem", outline: "none",
            fontFamily: "'Almarai',sans-serif", transition: "all .2s",
            direction: f.k === "phone" ? "ltr" : "rtl",
          }} />
      ))}
      <button type="submit" disabled={loading} style={{
        width: "100%", padding: "16px", background: "#0A4D68", color: "#fff", border: "none",
        borderRadius: 10, fontWeight: 700, fontSize: ".9rem", cursor: "pointer",
        fontFamily: "'Almarai',sans-serif", transition: "all .2s", opacity: loading ? .7 : 1,
      }}>
        {loading ? "جاري الإرسال..." : "سجّل الآن — احصل على البروشور"}
      </button>
    </form>
  )
}

/* ══════════════════════ MAIN ══════════════════════ */
export default function Home() {
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [showPopup, setShowPopup] = useState(false)
  const [popupForm, setPopupForm] = useState({ name: "", phone: "" })
  const [popupSent, setPopupSent] = useState(false)
  const [popupLoading, setPopupLoading] = useState(false)

  useEffect(() => {
    setMounted(true)
    const fn = () => setScrolled(window.scrollY > 80)
    window.addEventListener("scroll", fn)
    return () => window.removeEventListener("scroll", fn)
  }, [])

  useEffect(() => {
    try {
      if (!sessionStorage.getItem("ph_p")) {
        const t = setTimeout(() => { setShowPopup(true); sessionStorage.setItem("ph_p", "1") }, 6000)
        return () => clearTimeout(t)
      }
    } catch { }
  }, [])

  const submitPopup = async (e: React.FormEvent) => {
    e.preventDefault(); setPopupLoading(true)
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: WEB3_KEY, name: popupForm.name, phone: popupForm.phone, subject: "Lead — Palm Hills رأس الحكمة (Popup)", cc: CC_EMAIL }),
      })
      if (res.ok) setPopupSent(true); else setPopupLoading(false)
    } catch { setPopupLoading(false) }
  }

  const scroll = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })

  return (
    <div dir="rtl">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        body{background:#F7F6F3;color:#1a1a1a;font-family:'Almarai',sans-serif;font-size:16px;direction:rtl}
        .serif{font-family:'Cormorant Garamond',serif}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
        @keyframes kenBurns{0%{transform:scale(1)}100%{transform:scale(1.06)}}
        @keyframes wave{0%{background-position:0 50%}50%{background-position:100% 50%}100%{background-position:0 50%}}

        @media(max-width:768px){
          .nav{padding:0 16px!important;height:56px!important}
          .nav-links{display:none!important}
          .hero-inner{padding:0 20px 48px!important}
          .hero-inner h1{font-size:3rem!important}
          .stats-bar{flex-wrap:wrap!important;gap:16px!important;padding:20px 16px!important}
          .stats-bar>div{flex:1 1 40%!important;min-width:0!important}
          .section-pad{padding:48px 16px!important}
          .amenities-grid{grid-template-columns:repeat(2,1fr)!important}
          .villas-scroll{overflow-x:auto!important;grid-template-columns:repeat(4,280px)!important;padding-bottom:12px!important}
          .units-grid{grid-template-columns:1fr!important}
          .mp-grid{grid-template-columns:1fr!important}
          .mp-img{min-height:260px!important}
          .mp-text{padding:32px 20px!important}
          .contact-grid{grid-template-columns:1fr!important}
          .contact-left{padding:40px 20px!important}
          .contact-right{padding:40px 20px!important}
          .footer-inner{flex-direction:column!important;gap:12px!important;text-align:center!important;padding-bottom:80px!important}
          .float-btns{display:none!important}
        }
      `}</style>

      {/* ── NAV ── */}
      <nav className="nav" style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 40px", height: 68, transition: "all .4s",
        background: scrolled ? "rgba(247,246,243,.96)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(0,0,0,.05)" : "none",
        backdropFilter: scrolled ? "blur(20px)" : "none",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 10, height: 10, background: "#0A4D68", borderRadius: "50%" }} />
          <span className="serif" style={{ fontSize: "1.15rem", fontWeight: 600, letterSpacing: ".08em", color: scrolled ? "#1a1a1a" : "#fff" }}>
            PALM HILLS
          </span>
        </div>
        <div className="nav-links" style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {[["المشروع", "about"], ["الماستر بلان", "masterplan"], ["الأسعار", "prices"], ["تواصل", "contact"]].map(([l, id]) => (
            <button key={id} onClick={() => scroll(id)} style={{
              background: "none", border: "none", cursor: "pointer", fontSize: ".75rem", fontWeight: 600,
              color: scrolled ? "#888" : "rgba(255,255,255,.55)", letterSpacing: ".05em", transition: "color .2s",
              fontFamily: "'Almarai',sans-serif",
            }}
              onMouseEnter={e => e.currentTarget.style.color = scrolled ? "#1a1a1a" : "#fff"}
              onMouseLeave={e => e.currentTarget.style.color = scrolled ? "#888" : "rgba(255,255,255,.55)"}>
              {l}
            </button>
          ))}
          <a href={`tel:${PHONE}`} dir="ltr" style={{ fontSize: ".85rem", fontWeight: 700, color: scrolled ? "#0A4D68" : "#fff", textDecoration: "none" }}>
            0111 666 3367
          </a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{ position: "relative", height: "100vh", overflow: "hidden" }}>
        {mounted && <img src="/images/masterplan.jpg" alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", animation: "kenBurns 20s ease infinite alternate" }} />}
        {!mounted && <div style={{ position: "absolute", inset: 0, background: "#0A4D68" }} />}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,10,10,.95) 0%, rgba(10,10,10,.5) 40%, rgba(10,77,104,.2) 100%)" }} />

        <div className="hero-inner" style={{
          position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 10,
          padding: "0 56px 72px", maxWidth: 850,
        }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 20, padding: "7px 16px", background: "rgba(10,77,104,.7)", borderRadius: 24, backdropFilter: "blur(8px)" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80", animation: "pulse 1.5s infinite" }} />
            <span style={{ fontSize: ".72rem", fontWeight: 700, color: "#fff" }}>أول مطور مصري في رأس الحكمة</span>
          </div>

          <h1 className="serif" style={{
            fontSize: "clamp(3.5rem,8vw,6rem)", fontWeight: 300,
            color: "#fff", lineHeight: .95, marginBottom: 20, letterSpacing: "-.02em",
          }}>
            1,400<span style={{ fontSize: ".4em", fontWeight: 400, marginRight: 6, opacity: .5 }}>فدان</span><br />
            <span style={{ fontStyle: "italic", color: "rgba(255,255,255,.3)" }}>في قلب</span>{" "}
            <span style={{ color: "#6ECEDA" }}>رأس الحكمة</span>
          </h1>

          <p style={{ fontSize: ".95rem", color: "rgba(255,255,255,.4)", lineHeight: 1.9, maxWidth: 480, marginBottom: 28 }}>
            مدينة متكاملة على مدار العام — 4.8 كم شاطئ · تصميم OBMI ·
            مارينا دولية · مطار دولي · 3 فنادق فاخرة.
          </p>

          <div style={{ display: "flex", gap: 12 }}>
            <button onClick={() => scroll("contact")} style={{
              padding: "15px 32px", background: "#0A4D68", color: "#fff", border: "none",
              borderRadius: 10, fontWeight: 700, fontSize: ".88rem", cursor: "pointer",
              fontFamily: "'Almarai',sans-serif",
            }}>سجّل الآن</button>
            <a href={`${WA}?text=${encodeURIComponent("مرحباً، أنا مهتم بمشروع Palm Hills رأس الحكمة 1400 فدان")}`}
              target="_blank" rel="noopener noreferrer"
              style={{ padding: "15px 32px", background: "#25D366", color: "#fff", borderRadius: 10, fontWeight: 700, fontSize: ".88rem", textDecoration: "none" }}>
              💬 واتساب
            </a>
          </div>
        </div>

        {/* Scroll line */}
        <div style={{ position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)", zIndex: 10, textAlign: "center" }}>
          <div style={{ width: 1, height: 36, background: "rgba(255,255,255,.12)", margin: "0 auto 6px" }} />
          <span style={{ fontSize: ".55rem", color: "rgba(255,255,255,.18)", letterSpacing: ".25em" }}>SCROLL</span>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <div className="stats-bar" style={{
        display: "flex", justifyContent: "center", gap: 0, padding: "0",
        background: "#0A4D68",
      }}>
        {HIGHLIGHTS.map((s, i) => (
          <div key={i} style={{
            flex: 1, textAlign: "center", padding: "28px 16px",
            borderLeft: i > 0 ? "1px solid rgba(255,255,255,.08)" : "none",
          }}>
            <div className="serif" style={{ fontSize: "2rem", fontWeight: 300, color: "#fff", lineHeight: 1 }}>
              {s.val}<span style={{ fontSize: ".5em", opacity: .5, marginRight: 4 }}>{s.unit}</span>
            </div>
            <div style={{ fontSize: ".65rem", color: "rgba(255,255,255,.35)", marginTop: 4, letterSpacing: ".06em" }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* ── ABOUT ── */}
      <section id="about" className="section-pad" style={{ padding: "72px 40px", background: "#F7F6F3" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 12 }}>
                <div style={{ width: 40, height: 1, background: "#0A4D68" }} />
                <span style={{ fontSize: ".68rem", fontWeight: 700, letterSpacing: ".25em", color: "#0A4D68" }}>PALM HILLS DEVELOPMENTS</span>
                <div style={{ width: 40, height: 1, background: "#0A4D68" }} />
              </div>
              <h2 className="serif" style={{ fontSize: "2.4rem", fontWeight: 400, color: "#1a1a1a", marginBottom: 12 }}>
                مدينة متكاملة<span style={{ fontStyle: "italic", color: "#0A4D68" }}> على مدار العام</span>
              </h2>
              <p style={{ fontSize: ".9rem", color: "#888", maxWidth: 550, margin: "0 auto", lineHeight: 1.8 }}>
                تصميم OBMI العالمي — Fully Integrated City بكل المقومات من مطار دولي ومارينا لمنطقة أعمال ونوادي رياضية.
              </p>
            </div>
          </Reveal>

          {/* Amenities */}
          <div className="amenities-grid" style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 10 }}>
            {AMENITIES.map((a, i) => (
              <Reveal key={i} delay={i * .05}>
                <div style={{
                  background: "#fff", borderRadius: 12, padding: "20px 14px", textAlign: "center",
                  border: "1px solid rgba(0,0,0,.04)", transition: "all .3s", cursor: "default",
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 10px 30px rgba(10,77,104,.08)" }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none" }}>
                  <div style={{ fontSize: "1.6rem", marginBottom: 8 }}>{a.icon}</div>
                  <div style={{ fontSize: ".8rem", fontWeight: 700, color: "#1a1a1a", marginBottom: 2 }}>{a.t}</div>
                  <div style={{ fontSize: ".68rem", color: "#aaa" }}>{a.d}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── MASTERPLAN ── */}
      <section id="masterplan" style={{ background: "#0A4D68" }}>
        <div className="mp-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "55vh" }}>
          <div className="mp-img" style={{ position: "relative", overflow: "hidden", minHeight: "40vw" }}>
            <img src="/images/masterplan.jpg" alt="Masterplan" style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }} />
          </div>
          <div className="mp-text" style={{ padding: "56px 48px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 32, height: 1, background: "#6ECEDA" }} />
              <span style={{ fontSize: ".65rem", fontWeight: 700, letterSpacing: ".2em", color: "#6ECEDA" }}>MASTERPLAN</span>
            </div>
            <h2 className="serif" style={{ fontSize: "2rem", fontWeight: 400, color: "#fff", lineHeight: 1.15, marginBottom: 16 }}>
              4 صفوف فلل<br /><span style={{ fontStyle: "italic", color: "rgba(255,255,255,.35)" }}>كلها بإطلالة بحر كاملة</span>
            </h2>
            <p style={{ fontSize: ".88rem", color: "rgba(255,255,255,.4)", lineHeight: 1.9, marginBottom: 28 }}>
              تصميم OBMI يضمن إن كل الصفوف الأربعة ليها إطلالة بحر كاملة. 84% من المشروع مياه وخضرة، و95% من الوحدات بإطلالة لاجونز أو بحر مباشر.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {VILLAS.map((v, i) => (
                <div key={i} style={{
                  background: "rgba(255,255,255,.05)", borderRadius: 10, padding: "14px 16px",
                  border: "1px solid rgba(255,255,255,.06)", borderRight: `3px solid ${v.accent}`,
                }}>
                  <div style={{ fontSize: ".72rem", fontWeight: 700, color: v.accent, marginBottom: 4 }}>{v.row}</div>
                  <div style={{ fontSize: ".78rem", color: "rgba(255,255,255,.55)" }}>
                    {v.beds > 0 && <span>{v.beds} غرف · </span>}
                    {v.floor} · أرض {v.land}م² · بناء {v.bua}م²
                  </div>
                </div>
              ))}
            </div>

            <button onClick={() => scroll("contact")} style={{
              marginTop: 24, padding: "14px 28px", background: "#fff", color: "#0A4D68", border: "none",
              borderRadius: 10, fontWeight: 700, fontSize: ".85rem", cursor: "pointer",
              fontFamily: "'Almarai',sans-serif", alignSelf: "flex-start",
            }}>سجّل واحصل على الماستر بلان</button>
          </div>
        </div>
      </section>

      {/* ── PRICES ── */}
      <section id="prices" className="section-pad" style={{ padding: "72px 40px", background: "#F7F6F3" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 36 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 10 }}>
                <div style={{ width: 32, height: 1, background: "#0A4D68" }} />
                <span style={{ fontSize: ".68rem", fontWeight: 700, letterSpacing: ".25em", color: "#0A4D68" }}>PRICING</span>
                <div style={{ width: 32, height: 1, background: "#0A4D68" }} />
              </div>
              <h2 className="serif" style={{ fontSize: "2.2rem", fontWeight: 400 }}>الوحدات والأسعار</h2>
            </div>
          </Reveal>

          <div className="units-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {UNITS.map((u, i) => (
              <Reveal key={i} delay={i * .04}>
                <div style={{
                  background: "#fff", borderRadius: 12, padding: "22px 20px",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  border: "1px solid rgba(0,0,0,.04)", transition: "all .25s", position: "relative", overflow: "hidden",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(10,77,104,.15)"; e.currentTarget.style.transform = "translateY(-2px)" }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(0,0,0,.04)"; e.currentTarget.style.transform = "translateY(0)" }}>
                  {u.tag && <div style={{ position: "absolute", top: 8, left: 8, background: "#0A4D68", color: "#fff", padding: "3px 10px", borderRadius: 6, fontSize: ".6rem", fontWeight: 700 }}>{u.tag}</div>}
                  <span style={{ fontSize: ".88rem", fontWeight: 600 }}>{u.type}</span>
                  <span className="serif" style={{ fontSize: "1.1rem", color: "#0A4D68", fontWeight: 600 }}>{u.price} ج</span>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Payment */}
          <Reveal delay={.2}>
            <div style={{ marginTop: 28, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              {[
                { t: "جميع الأنواع", d: "5% مقدم + 5% تعاقد", d2: "تقسيط 10 سنوات" },
                { t: "فلل صف 1–4", d: "5% مقدم + 5% تعاقد", d2: "تقسيط 8 سنوات" },
                { t: "الأجانب", d: "نظام سداد كامل", d2: "مش لحد التسليم فقط" },
              ].map((p, i) => (
                <div key={i} style={{
                  background: "#fff", borderRadius: 12, padding: "20px", textAlign: "center",
                  border: "1px solid rgba(0,0,0,.04)",
                }}>
                  <div style={{ fontSize: ".68rem", fontWeight: 700, letterSpacing: ".1em", color: "#0A4D68", marginBottom: 8 }}>{p.t}</div>
                  <div style={{ fontSize: ".88rem", fontWeight: 700, color: "#1a1a1a", marginBottom: 2 }}>{p.d}</div>
                  <div style={{ fontSize: ".78rem", color: "#888" }}>{p.d2}</div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={.3}>
            <div style={{ textAlign: "center", marginTop: 20 }}>
              <span style={{ fontSize: ".82rem", color: "#0A4D68", fontWeight: 700 }}>💰 عمولة الوسطاء: 3%</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact">
        <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "60vh" }}>
          <div className="contact-left" style={{ background: "#0A4D68", padding: "64px 56px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 32, height: 1, background: "#6ECEDA" }} />
              <span style={{ fontSize: ".65rem", fontWeight: 700, letterSpacing: ".2em", color: "#6ECEDA" }}>تواصل معنا</span>
            </div>
            <h2 className="serif" style={{ fontSize: "2.4rem", fontWeight: 400, color: "#fff", lineHeight: 1.1, marginBottom: 16 }}>
              ابدأ رحلتك<br /><span style={{ fontStyle: "italic", color: "rgba(255,255,255,.3)" }}>في رأس الحكمة</span>
            </h2>
            <p style={{ fontSize: ".88rem", color: "rgba(255,255,255,.4)", lineHeight: 1.9, marginBottom: 32 }}>
              سجّل بياناتك واحصل على البروشور والأسعار التفصيلية. فريقنا هيتواصل معاك خلال 24 ساعة.
            </p>
            <a href={`tel:${PHONE}`} dir="ltr" className="serif" style={{ fontSize: "2.2rem", fontWeight: 500, color: "#fff", textDecoration: "none", marginBottom: 24 }}>
              0111 666 3367
            </a>
            <div style={{ display: "flex", gap: 10 }}>
              <a href={`${WA}?text=${encodeURIComponent("مرحباً، أنا مهتم بمشروع Palm Hills رأس الحكمة 1400 فدان")}`}
                target="_blank" rel="noopener noreferrer"
                style={{ padding: "14px 24px", background: "#25D366", color: "#fff", fontWeight: 700, fontSize: ".82rem", textDecoration: "none", borderRadius: 10 }}>💬 واتساب</a>
              <a href={`tel:${PHONE}`} style={{ padding: "14px 24px", border: "1px solid rgba(255,255,255,.2)", color: "#fff", fontWeight: 700, fontSize: ".82rem", textDecoration: "none", borderRadius: 10 }}>📞 اتصل</a>
            </div>
          </div>
          <div className="contact-right" style={{ background: "#EDE9E3", padding: "64px 56px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <span style={{ fontSize: ".68rem", fontWeight: 700, letterSpacing: ".2em", color: "#0A4D68", marginBottom: 8 }}>سجّل بياناتك</span>
            <h3 className="serif" style={{ fontSize: "1.7rem", fontWeight: 400, marginBottom: 6, color: "#1a1a1a" }}>احصل على البروشور</h3>
            <p style={{ fontSize: ".78rem", color: "#888", marginBottom: 24 }}>والأسعار التفصيلية وخطط السداد</p>
            <LeadForm />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#0A3A50", padding: "20px 40px 80px" }}>
        <div className="footer-inner" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 8, height: 8, background: "#6ECEDA", borderRadius: "50%" }} />
            <span className="serif" style={{ fontSize: ".88rem", letterSpacing: ".1em", color: "rgba(255,255,255,.5)" }}>PALM HILLS</span>
          </div>
          <span style={{ fontSize: ".62rem", color: "rgba(255,255,255,.15)" }}>© 2026 Palm Hills Developments | وكيل معتمد</span>
        </div>
      </footer>

      {/* ── POPUP ── */}
      {showPopup && (
        <div style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem", background: "rgba(0,0,0,.7)", backdropFilter: "blur(6px)" }}>
          <div style={{ background: "#fff", maxWidth: 400, width: "100%", borderRadius: 16, overflow: "hidden", boxShadow: "0 25px 80px rgba(0,0,0,.3)" }}>
            <div style={{ background: "#0A4D68", padding: "24px 28px", color: "#fff", position: "relative" }}>
              <button onClick={() => setShowPopup(false)} style={{ position: "absolute", top: 12, left: 16, background: "none", border: "none", color: "rgba(255,255,255,.5)", fontSize: "1.2rem", cursor: "pointer" }}>✕</button>
              <span style={{ fontSize: ".6rem", fontWeight: 700, letterSpacing: ".2em", color: "#6ECEDA", display: "block", marginBottom: 8 }}>رأس الحكمة</span>
              <h2 className="serif" style={{ fontSize: "1.5rem", fontWeight: 400, lineHeight: 1.15 }}>
                1,400 فدان<br /><span style={{ fontWeight: 600 }}>احجز مكانك الآن</span>
              </h2>
            </div>
            <div style={{ padding: "24px 28px" }}>
              {popupSent ? (
                <div style={{ textAlign: "center", padding: "2rem 0" }}>
                  <div style={{ fontSize: "2.5rem", marginBottom: 8 }}>✅</div>
                  <p style={{ fontWeight: 700 }}>تم التسجيل!</p>
                  <p style={{ fontSize: ".78rem", color: "#888", marginTop: 6 }}>هنتواصل معاك قريباً</p>
                  <button onClick={() => setShowPopup(false)} style={{ marginTop: 14, padding: "10px 28px", background: "#0A4D68", color: "#fff", border: "none", fontWeight: 700, cursor: "pointer", borderRadius: 8, fontFamily: "'Almarai',sans-serif" }}>إغلاق</button>
                </div>
              ) : (
                <form onSubmit={submitPopup}>
                  <style>{`.pp-i::placeholder{color:#aaa}.pp-i:focus{border-color:#0A4D68!important}`}</style>
                  <p style={{ fontSize: ".78rem", color: "#888", marginBottom: 14, lineHeight: 1.7 }}>سجّل بياناتك واحصل على البروشور والأسعار</p>
                  {[{ p: "الاسم الكريم *", k: "name" }, { p: "رقم الهاتف *", k: "phone" }].map(f => (
                    <input key={f.k} className="pp-i" placeholder={f.p}
                      value={(popupForm as any)[f.k]} onChange={e => setPopupForm({ ...popupForm, [f.k]: e.target.value })} required
                      type={f.k === "phone" ? "tel" : "text"}
                      style={{ width: "100%", padding: "13px 16px", marginBottom: 10, background: "#f5f4f0", border: "1px solid rgba(0,0,0,.06)", borderRadius: 10, fontSize: ".85rem", outline: "none", fontFamily: "'Almarai',sans-serif", direction: f.k === "phone" ? "ltr" : "rtl", color: "#1a1a1a" }} />
                  ))}
                  <button type="submit" disabled={popupLoading} style={{ width: "100%", padding: "14px", background: "#0A4D68", color: "#fff", border: "none", borderRadius: 10, fontWeight: 700, fontSize: ".82rem", cursor: "pointer", fontFamily: "'Almarai',sans-serif", opacity: popupLoading ? .7 : 1 }}>
                    {popupLoading ? "..." : "🏖 سجّل الآن"}
                  </button>
                  <a href={`${WA}?text=${encodeURIComponent("مرحباً، أنا مهتم بمشروع Palm Hills رأس الحكمة 1400 فدان")}`}
                    target="_blank" rel="noopener noreferrer"
                    style={{ display: "block", marginTop: 8, padding: "12px", background: "#25D366", color: "#fff", fontWeight: 700, fontSize: ".75rem", textAlign: "center", textDecoration: "none", borderRadius: 10 }}>💬 واتساب مباشرة</a>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* FLOAT BUTTONS */}
      <div className="float-btns" style={{ position: "fixed", bottom: 80, left: 24, zIndex: 50, display: "flex", flexDirection: "column", gap: 10 }}>
        <a href={`tel:${PHONE}`} style={{ width: 50, height: 50, borderRadius: 14, background: "#0A4D68", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(10,77,104,.3)", textDecoration: "none" }}>
          <svg viewBox="0 0 24 24" style={{ width: 22, height: 22, fill: "#fff" }}><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" /></svg>
        </a>
        <a href={`${WA}?text=${encodeURIComponent("مرحباً، أنا مهتم بمشروع Palm Hills رأس الحكمة")}`}
          target="_blank" rel="noopener noreferrer"
          style={{ width: 50, height: 50, borderRadius: 14, background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(37,211,102,.3)", textDecoration: "none" }}>
          <svg viewBox="0 0 24 24" style={{ width: 22, height: 22, fill: "#fff" }}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
        </a>
      </div>

      {/* MOBILE BAR */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 40, display: "grid", gridTemplateColumns: "1fr 1fr" }}>
        <a href={`tel:${PHONE}`} style={{ padding: "16px", background: "#0A4D68", color: "#fff", fontWeight: 700, fontSize: ".78rem", textAlign: "center", textDecoration: "none" }}>📞 اتصل الآن</a>
        <a href={`${WA}?text=${encodeURIComponent("مرحباً، أنا مهتم بمشروع Palm Hills رأس الحكمة")}`}
          target="_blank" rel="noopener noreferrer"
          style={{ padding: "16px", background: "#25D366", color: "#fff", fontWeight: 700, fontSize: ".78rem", textAlign: "center", textDecoration: "none" }}>💬 واتساب</a>
      </div>
    </div>
  )
}
