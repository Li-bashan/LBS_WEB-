"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const facets = [
  {
    label: "我在做什么",
    value: "程序员 / 创作者",
    note: "一边写代码，一边把正在形成的东西慢慢公开出来。",
  },
  {
    label: "我从哪里取材",
    value: "日常 / 骑行 / 观察",
    note: "很多表达都不是凭空来的，而是从真实生活里一点点长出来的。",
  },
  {
    label: "我怎么表达",
    value: "文字 / 图片 / 视频",
    note: "把文字、图片和视频都放进来，让这里更接近我本人的样子。",
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-6">
      <div className="section-shell rounded-[32px] border border-white/10 bg-black/20 px-5 py-5 backdrop-blur md:px-8 md:py-7">
        <div className="flex items-center justify-between gap-4 rounded-[24px] border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/72">
          <div className="flex items-center gap-3">
            <span className="accent-dot" />
            <span>Li Bashan / Personal Site</span>
          </div>
          <nav className="hidden gap-6 md:flex">
            <a href="#about">简介</a>
            <a href="#projects">内容</a>
            <a href="#contact">联系</a>
          </nav>
        </div>

        <div className="grid gap-10 px-1 py-10 md:grid-cols-[1.02fr_0.98fr] md:items-center md:px-2 md:py-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mb-4 text-sm uppercase tracking-[0.34em] text-[#5bf3ff]"
            >
              李巴山 / Notes, images, ongoing work
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="max-w-4xl text-[clamp(3.4rem,10vw,7.4rem)] leading-[0.94] tracking-[-0.04em]"
              style={{ fontFamily: '"Noto Serif SC", serif' }}
            >
              把一个仍在生长中的人，
              <br />
              慢慢整理成可被看见的样子。
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="mt-6 max-w-2xl text-base leading-8 text-white/72 md:text-lg"
            >
              我是李巴山。我不想把自己写成一个已经完成的人。我更想把我正在做的事、我怎么生活、我怎么观察这个世界，以及我留下来的文字、图片和视频，都慢慢放到这里。
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <a className="solid-button" href="#projects">
                看我现在的内容档案
              </a>
              <a className="outline-button" href="#contact">
                通过邮箱联系
              </a>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="mt-5 text-sm tracking-[0.12em] text-white/45"
            >
              所谓命运，就是我们在不知情的时候做的决定。
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="portrait-shell"
          >
            <div className="portrait-glow" />
            <div className="portrait-card">
              <div className="portrait-badge">最像我的一张</div>
              <div className="portrait-image-wrap">
                <Image
                  src="/portrait/myself-main.png"
                  alt="李巴山肖像"
                  fill
                  priority
                  className="portrait-image"
                  sizes="(min-width: 1024px) 42vw, 100vw"
                />
              </div>
              <div className="portrait-note">
                <p className="text-sm uppercase tracking-[0.28em] text-white/42">Portrait note</p>
                <h2 className="mt-3 text-2xl font-semibold">真实生长中，也尽量保持清醒和锋利。</h2>
                <p className="mt-3 max-w-md text-sm leading-7 text-white/68">
                  这张照片对我来说不只是装饰。我想先把人放在前面，再去谈那些概念和表达。
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-2 grid gap-3 md:grid-cols-3 md:px-2">
          {facets.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36 + index * 0.08 }}
              className="rounded-[20px] border border-white/10 bg-white/[0.04] px-4 py-5"
            >
              <p className="text-sm text-white/55">{item.label}</p>
              <p className="mt-3 text-2xl font-semibold text-white">{item.value}</p>
              <p className="mt-2 text-sm leading-6 text-white/68">{item.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
