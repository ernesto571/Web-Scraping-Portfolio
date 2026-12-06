import { useEffect, useRef } from "react"

const dv = (n) => `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${n}/${n}-original.svg`
const hw = (path) => `https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/${path}`

// icon: "" = still waiting for a link. dark: true = icon is black, so it gets inverted in dark mode
const groups = [
  { title: "Web Scraping & Crawling", items: [
    { label: "Scrapy", icon: "https://dashboardicons.com/api/icons/external/simpleicons/scrapy/brand.png" },
    { label: "curl_cffi", icon: "" },
    { label: "asyncio", icon: "" },
    { label: "HTML parsing", icon: "" },
    { label: "Data Mining", icon: "" },
  ] },
  { title: "Anti-Bot & Reverse Engineering", items: [
    { label: "TLS/browser fingerprint impersonation", icon: "" },
    { label: "Rotating ISP proxy pools", icon: "" },
    { label: "CAPTCHA solver integration", icon: "" },
    { label: "Session & cookie handling", icon: "" },
    { label: "Waiting-room / queue handling", icon: "" },
    { label: "Private API reverse engineering", icon: "" },
  ] },
  { title: "Browser Automation", items: [
    { label: "Chrome extensions", icon: dv("chrome") },
    { label: "Real-time task distribution with Socket.IO", icon: dv("socketio"), dark: true },
  ] },
  { title: "Languages", items: [
    { label: "Python", icon: dv("python") },
    { label: "JavaScript", icon: dv("javascript") },
    { label: "TypeScript", icon: dv("typescript") },
    { label: "PHP", icon: dv("php") },
  ] },
  { title: "Backend & Tools", items: [
    { label: "Node.js", icon: dv("nodejs") },
    { label: "Express", icon: dv("express"), dark: true },
    { label: "FastAPI", icon: dv("fastapi") },
    { label: "Flask", icon: dv("flask"), dark: true },
    { label: "Django", icon: hw("png/django.png") },
    { label: "PyQt6", icon: dv("qt") },
    { label: "PyInstaller", icon: "" },
    { label: "RESTful APIs", icon: "" },
  ] },
  { title: "Data & Storage", items: [
    { label: "PostgreSQL", icon: dv("postgresql") },
    { label: "MySQL", icon: dv("mysql") },
    { label: "MongoDB", icon: dv("mongodb") },
    { label: "Snowflake", icon: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@latest/light/snowflake-color.png" },
    { label: "ETL", icon: "" },
    { label: "Apache Airflow", icon: dv("apacheairflow") },
    { label: "Kafka", icon: dv("apachekafka") },
    { label: "Spark", icon: dv("apachespark") },
  ] },
  { title: "Cloud & DevOps", items: [
    { label: "AWS", icon: hw("webp/aws.webp") },
    { label: "GCP", icon: dv("googlecloud") },
    { label: "Docker", icon: dv("docker") },
    { label: "Railway", icon: hw("webp/railway.webp") },
    { label: "Windows VPS deployment", icon: dv("windows8") },
    { label: "CI/CD", icon: dv("githubactions"), dark: true },
    { label: "Git", icon: dv("git") },
  ] },
]

export default function Stack() {
  const headingRef = useRef(null)
  const cardRefs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("animate-in"); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.12 })
    if (headingRef.current) observer.observe(headingRef.current)
    cardRefs.current.forEach((el) => { if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])

  return (
    <section id="stack" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-16">
      <div ref={headingRef} className="fade-up text-center">
        <span className="inline-block rounded-full border border-acc px-4 py-1 text-xs font-semibold text-acc">Toolbox</span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">Tech Stack & Skills</h2>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {groups.map((g, i) => (
          <div key={g.title} ref={(el) => { cardRefs.current[i] = el }} className="card-anim rounded-3xl border border-line bg-soft p-6 shadow-sm" style={{ transitionDelay: `${(i % 2) * 0.1}s` }}>
            <h3 className="font-bold">{g.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.items.map((f) => (
                <span key={f.label} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-2.5 py-1 text-xs font-medium">
                  {f.icon && <img src={f.icon} alt="" className={`h-3.5 w-3.5 ${f.dark ? "dark:invert" : ""}`} onError={(e) => e.currentTarget.remove()} />}
                  {f.label}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}