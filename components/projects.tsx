"use client";

import Image from "next/image";
import { useState } from "react";

const highlights = [
  {
    title: "惯性定律：高筑墙，广积粮，缓称王",
    summary:
      "从趋势、改革与滞后效应切入，写的是惯性，也是人在正确方向上仍然要经历的一段漫长低谷。它既有判断力，也有一种愿意熬过去的耐心。",
    meta: ["小红书文章", "判断", "长期过程"],
    sourceUrl:
      "https://www.xiaohongshu.com/explore/691036350000000005011350?xsec_token=ABReLMlwjJYxnfIywJlbNx67K-zYkv9KgZnB78zSoSGmU=&xsec_source=pc_user",
    image: "/xiaohongshu-images/inertia-law.webp",
  },
  {
    title: "“充裕-稀缺”：稀缺的根基，是“充裕”",
    summary:
      "我会反复写这类主题，因为很多失衡都不是突然发生的，而是在看似宽松的时候就已经开始形成。",
    meta: ["小红书文章", "资源结构", "方法感"],
    sourceUrl:
      "https://www.xiaohongshu.com/user/profile/651f72f90000000023027fa8/691032d700000000050326dd?xsec_token=ABReLMlwjJYxnfIywJlbNx6-JhGkSghSgkZN-YkNJHnRc=&xsec_source=pc_user",
    image: "/xiaohongshu-images/abundance-scarcity.webp",
  },
  {
    title: "元资源：规划和管理好自己的“带宽”",
    summary:
      "我写它，不只是想谈一个概念，也是想把自己怎样分配时间、注意力和生活讲得更诚实一点。",
    meta: ["小红书文章", "带宽", "认知整理"],
    sourceUrl:
      "https://www.xiaohongshu.com/user/profile/651f72f90000000023027fa8/6910325b00000000040037a8?xsec_token=ABReLMlwjJYxnfIywJlbNx62uOzPXFcJdVxdWK5aw7FLc=&xsec_source=pc_user",
    image: "/xiaohongshu-images/bandwidth-resource-20260429.jpg",
  },
];

const archive = [
  "健康是我生命的基石",
  "读书沦为“社交货币”，我们杀死了独立思考",
  "亚当斯：为什么“目标设定”是当代最大骗局？",
  "《身体日记》摘录",
  "如何平衡生活和工作呢",
  "最难的不是做想做的事，而是知道想要什么",
  "边界觉醒 x 爆肝顿悟",
  "不急不虚",
];

const threads = [
  {
    name: "生活里的判断",
    description: "不是站在外面讲道理，而是在生活里慢慢形成自己的判断。",
  },
  {
    name: "程序员的自我建设",
    description: "个人项目、能力成长与表达方式，都还在持续搭建。",
  },
  {
    name: "骑行带来的现场感",
    description: "身体的疲惫、通勤的距离、路上的节奏，都会反过来影响表达。",
  },
  {
    name: "图文化的小红书作品",
    description: "小红书图文、本地图片和视频一起构成这个阶段的个人档案。",
  },
];

const galleryImages = [
  {
    src: "/image-show/show-3.jpg",
    alt: "李巴山展示主图 1",
    variant: "hero",
    priority: true,
  },
  {
    src: "/image-show/show-8.jpg",
    alt: "李巴山展示图片 8",
    variant: "medium",
  },
  {
    src: "/image-show/show-14.jpg",
    alt: "李巴山展示图片 14",
    variant: "medium",
  },
  {
    src: "/image-show/show-1.jpg",
    alt: "李巴山展示图片 1",
    variant: "thumb",
  },
  {
    src: "/image-show/show-6.jpg",
    alt: "李巴山展示图片 6",
    variant: "thumb",
  },
  {
    src: "/image-show/show-11.jpg",
    alt: "李巴山展示图片 11",
    variant: "thumb",
  },
  {
    src: "/image-show/show-19.jpg",
    alt: "李巴山展示图片 19",
    variant: "thumb",
  },
  {
    src: "/image-show/show-24.jpg",
    alt: "李巴山展示图片 24",
    variant: "thumb",
  },
] as const;

const videos = [
  {
    title: "骑行片段 01",
    note: "通勤与进入状态的开场。",
    src: "/video-show/video-1.mp4",
  },
  {
    title: "骑行片段 02",
    note: "速度、呼吸和路感一起出现。",
    src: "/video-show/video-2.mp4",
  },
  {
    title: "骑行片段 03",
    note: "身体感比语言更早抵达。",
    src: "/video-show/video-3.mp4",
  },
  {
    title: "骑行片段 04",
    note: "这部分更像日常里的现场记录。",
    src: "/video-show/video-4.mp4",
  },
  {
    title: "骑行片段 05",
    note: "把节奏和状态留在影像里。",
    src: "/video-show/video-5.mp4",
  },
];

export function Projects() {
  const [activeVideo, setActiveVideo] = useState(videos[0]);
  const heroImage = galleryImages.find((image) => image.variant === "hero");
  const mediumImages = galleryImages.filter((image) => image.variant === "medium");
  const thumbImages = galleryImages.filter((image) => image.variant === "thumb");

  if (!heroImage) {
    return null;
  }

  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="section-shell">
        <p className="section-kicker">Curated archive</p>
        <h2 className="section-title">
          我更想把这里做成一个内容档案，而不是一页抽象概念的自我介绍。
        </h2>
        <p className="section-copy">
          这里放的不只是我写下来的判断，也有我留下来的图片和视频。它们一起把我这一阶段的表达、生活现场和状态慢慢留在这里。
        </p>

        <div className="mt-10 grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {highlights.map((item, index) => (
              <article
                key={item.title}
                className={`glow-card overflow-hidden rounded-[28px] ${index === 1 ? "xl:translate-y-8" : ""}`}
              >
                <div className="content-image-shell aspect-[4/5] overflow-hidden border-b border-white/10">
                  <Image
                    className="content-image"
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1280px) 22rem, (min-width: 768px) 40vw, 100vw"
                  />
                </div>
                <div className="p-5 md:p-6">
                  <div className="flex items-center justify-between gap-3 text-sm text-white/50">
                    <span>精选内容</span>
                    <span>{item.meta[1]}</span>
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold leading-tight">{item.title}</h3>
                  <p className="mt-4 text-base leading-7 text-white/72">{item.summary}</p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {item.meta.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/64"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    className="mt-7 inline-flex text-sm text-[#5bf3ff]"
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    去看原帖
                  </a>
                </div>
              </article>
            ))}
          </div>

          <aside className="glow-card rounded-[28px] p-5 md:p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-white/45">More from Xiaohongshu</p>
            <h3 className="mt-4 text-2xl font-semibold">这一部分会继续往下长。</h3>
            <p className="mt-4 text-sm leading-7 text-white/68">
              这里先保留已经整理好的内容线索。后面还可以继续往里补更多小红书图文、骑行内容和新的个人项目片段。
            </p>
            <div className="mt-6 grid gap-3">
              {archive.map((item) => (
                <div
                  key={item}
                  className="rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-4 text-sm leading-6 text-white/72"
                >
                  {item}
                </div>
              ))}
            </div>
            <a
              className="mt-6 inline-flex rounded-full border border-white/10 px-4 py-2 text-sm text-white/72 transition hover:-translate-y-0.5 hover:border-white/20"
              href="https://www.xiaohongshu.com/user/profile/651f72f90000000023027fa8"
              target="_blank"
              rel="noreferrer"
            >
              打开我的小红书主页
            </a>
          </aside>
        </div>

        <div className="media-panel mt-16 rounded-[32px] p-5 md:p-7">
          <div className="grid gap-10 xl:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="section-kicker">Image show</p>
              <h3 className="mt-3 text-3xl font-semibold" style={{ fontFamily: '"Noto Serif SC", serif' }}>
                留一小块给图片，让气质自己说话。
              </h3>
              <p className="mt-4 max-w-md text-sm leading-7 text-white/68">
                我想在这里留一点空白，不把什么都解释完。有些东西比起讲清楚，更适合让人自己慢慢看到。
              </p>
            </div>
            <div className="gallery-collage">
              <article className="gallery-hero-card">
                <div className="gallery-hero-glow" />
                <div className="gallery-hero-frame">
                  <div className="gallery-hero-badge">Image note</div>
                  <div className="gallery-hero-image-shell">
                    <Image
                      src={heroImage.src}
                      alt={heroImage.alt}
                      fill
                      priority={heroImage.priority}
                      sizes="(min-width: 1280px) 28rem, (min-width: 768px) 42vw, 100vw"
                      className="gallery-hero-image"
                    />
                  </div>
                  <div className="gallery-hero-note">
                    <p className="text-sm uppercase tracking-[0.28em] text-white/42">Visual trace</p>
                    <h4 className="mt-3 text-2xl font-semibold">有些部分，我更想用图片来说。</h4>
                    <p className="mt-3 text-sm leading-7 text-white/68">
                      它们不需要承担太多说明，更像是我留在这里的一点气息。能让你看到一点我，就够了。
                    </p>
                  </div>
                </div>
              </article>

              <div className="gallery-side-stack">
                <div className="gallery-medium-grid">
                  {mediumImages.map((image) => (
                    <div key={image.src} className="gallery-medium-card">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 1280px) 14rem, (min-width: 768px) 22vw, 50vw"
                        className="gallery-thumb-image"
                      />
                    </div>
                  ))}
                </div>

                <div className="gallery-thumb-grid">
                  {thumbImages.map((image) => (
                    <div key={image.src} className="gallery-thumb">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 1280px) 8rem, (min-width: 768px) 14vw, 33vw"
                        className="gallery-thumb-image"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="media-panel mt-8 rounded-[32px] p-5 md:p-7">
          <div className="grid gap-8 xl:grid-cols-[1.12fr_0.88fr] xl:items-start">
            <div>
              <p className="section-kicker">Video show</p>
              <h3 className="mt-3 text-3xl font-semibold" style={{ fontFamily: '"Noto Serif SC", serif' }}>
                让视频把骑行里的节奏和身体感带进来。
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/68">
                这一块我不想做得太复杂。我只是想把这些片段放进来，让这里除了文字之外，也多一点节奏、呼吸和身体感。
              </p>

              <div className="video-stage mt-6">
                <video key={activeVideo.src} controls playsInline preload="metadata" className="video-stage-player">
                  <source src={activeVideo.src} type="video/mp4" />
                </video>
                <div className="mt-4 flex items-center justify-between gap-4">
                  <div>
                    <h4 className="text-xl font-semibold">{activeVideo.title}</h4>
                    <p className="mt-2 text-sm leading-7 text-white/64">{activeVideo.note}</p>
                  </div>
                  <div className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/54">5 个片段</div>
                </div>
              </div>
            </div>

            <div className="grid gap-3">
              {videos.map((video) => {
                const isActive = video.src === activeVideo.src;
                return (
                  <button
                    key={video.src}
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className={`video-selector text-left ${isActive ? "video-selector-active" : ""}`}
                  >
                    <span className="block text-sm uppercase tracking-[0.24em] text-white/40">Clip</span>
                    <span className="mt-3 block text-lg font-semibold text-white">{video.title}</span>
                    <span className="mt-2 block text-sm leading-6 text-white/64">{video.note}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {threads.map((thread) => (
            <div key={thread.name} className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-[#5bf3ff]">Thread</p>
              <h3 className="mt-4 text-xl font-semibold">{thread.name}</h3>
              <p className="mt-3 text-sm leading-7 text-white/64">{thread.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
