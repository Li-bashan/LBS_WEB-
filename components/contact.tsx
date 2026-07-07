export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="section-shell">
        <div className="glow-card grid gap-8 rounded-[32px] p-6 md:grid-cols-[1fr_0.9fr] md:p-8">
          <div>
            <p className="section-kicker">Contact</p>
            <h2 className="section-title">如果你想联系我，可以直接给我发邮件。</h2>
            <p className="section-copy">
              这一版里，我先把邮箱作为唯一公开联系方式。简单一点，也更适合长期放在这里。
            </p>

            <a
              className="mt-8 block rounded-[24px] border border-white/10 bg-white/[0.04] p-5 transition hover:-translate-y-1 hover:border-white/20"
              href="mailto:1737358698@qq.com"
            >
              <p className="text-sm uppercase tracking-[0.28em] text-white/45">Email</p>
              <p className="mt-3 break-all text-2xl font-semibold">1737358698@qq.com</p>
              <p className="mt-2 text-sm text-white/58">点击即可发送邮件联系我。</p>
            </a>
          </div>

          <div className="flex items-center justify-center">
            <div className="w-full max-w-[320px] rounded-[30px] border border-white/10 bg-[#0a1320] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
              <div className="rounded-[24px] border border-white/10 bg-[linear-gradient(135deg,rgba(91,243,255,0.08),rgba(244,91,255,0.1))] p-6">
                <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-sm uppercase tracking-[0.28em] text-white/45">Open for</p>
                  <div className="mt-4 grid gap-3 text-sm text-white/70">
                    <div className="rounded-[16px] border border-white/10 px-4 py-3">内容交流</div>
                    <div className="rounded-[16px] border border-white/10 px-4 py-3">项目合作</div>
                    <div className="rounded-[16px] border border-white/10 px-4 py-3">长期连接</div>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-center text-sm text-white/58">欢迎通过邮箱与我建立联系</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
