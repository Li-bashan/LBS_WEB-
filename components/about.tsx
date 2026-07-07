const traits = [
  "程序员 / 个人项目持续建设中",
  "文字、图片与短内容并行",
  "骑行带来的身体感与现场感",
  "不急着完成，先把真实整理出来",
];

export function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="section-shell grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-10">
        <div>
          <p className="section-kicker">About</p>
          <h2 className="section-title">
            我想让别人看到的，不只是观点，也包括我正在怎样生活、怎样形成自己。
          </h2>
        </div>

        <div className="glow-card rounded-[28px] p-6 md:p-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-white/45">Who I am</p>
              <p className="mt-4 text-lg leading-8 text-white/78">
                我是李巴山，一名程序员，也是在通过公开表达持续整理自己的人。比起把自己说成一个已经稳定成型的人，我更愿意把仍在生长、仍在试错、仍在慢慢变清晰的状态保留下来。
              </p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-white/45">What is here</p>
              <p className="mt-4 text-lg leading-8 text-white/78">
                这里会同时放我对生活结构、判断、节奏与认知的思考，也会放更贴近现场的内容：骑行时的感受、日常里长出来的观察，以及从小红书作品里整理出来的文字和图片。它们合在一起，才比较接近我这个人。
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {traits.map((item) => (
              <div
                key={item}
                className="rounded-[20px] border border-white/10 bg-white/[0.04] px-4 py-5 text-sm leading-6 text-white/72"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
