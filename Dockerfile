# 正贤学习平台 · Web 服务镜像
#
# 与 Electron 桌面版的区别：不打包浏览器，改用 HTTP 网关暴露 IPC 渠道，
# 打印用 Puppeteer 渲染同一份 /print 页面导出 PDF。
#
# 构建：docker build -t zx-study-web .
# 运行：docker run -p 3000:3000 -v zx-study-data:/app/data zx-study-web
#
# 国内网络可加 --build-arg NPM_REGISTRY=https://registry.npmmirror.com

# ---------- 构建阶段 ----------
FROM node:22-bookworm-slim AS build

# npm 源：默认官方源，国内可换成 npmmirror
ARG NPM_REGISTRY=https://registry.npmjs.org
RUN npm config set registry ${NPM_REGISTRY}

# 国内网络下官方源很慢，默认走中科大镜像；海外环境可 --build-arg APT_MIRROR=deb.debian.org
ARG APT_MIRROR=mirrors.ustc.edu.cn
RUN sed -ri "s|deb.debian.org|${APT_MIRROR}|g" /etc/apt/sources.list.d/debian.sources 2>/dev/null || \
    sed -ri "s|deb.debian.org|${APT_MIRROR}|g" /etc/apt/sources.list

# 原生模块编译与 Electron 构建需要的基础工具
RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 make g++ ca-certificates \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# 先装依赖，利用缓存
COPY package.json package-lock.json ./
# Electron 只在桌面端需要，Web 构建时跳过它的二进制下载
ENV ELECTRON_SKIP_BINARY_DOWNLOAD=1
# better-sqlite3 的 prebuild-install 会从 GitHub Releases 下载预编译包，国内常超时；
# 这里允许指定镜像，超时时也能回退到本阶段已装好的 python3/make/g++ 做源码编译
ARG PREBUILD_MIRROR=""
ENV npm_config_better_sqlite3_binary_host_mirror=${PREBUILD_MIRROR}
RUN npm ci --ignore-scripts \
  && npm rebuild better-sqlite3

COPY . .
# 构建 renderer 与 main（server 入口一并产出到 out/main）
RUN npm run build:web

# 单独生成一份只含生产依赖的 node_modules，供 runtime 阶段使用。
# 直接复用上面已经装好并编译好的 node_modules，避免 /prod 里再触发
# better-sqlite3 的 prebuild-install（国内常超时）。
RUN mkdir -p /prod/node_modules && cp -r /app/node_modules/* /prod/node_modules/ \
  && cd /prod \
  && (rm -rf node_modules/electron node_modules/electron-builder node_modules/typescript \
        node_modules/vue-tsc node_modules/eslint node_modules/vite node_modules/electron-vite \
        node_modules/@eslint node_modules/@types node_modules/prettier 2>/dev/null || true)

# ---------- 运行阶段 ----------
FROM node:22-bookworm-slim AS runtime

# npm 源：默认官方源，国内可换成 npmmirror
ARG NPM_REGISTRY=https://registry.npmjs.org
RUN npm config set registry ${NPM_REGISTRY}

# 国内网络下官方源很慢，默认走中科大镜像；海外环境可 --build-arg APT_MIRROR=deb.debian.org
ARG APT_MIRROR=mirrors.ustc.edu.cn
RUN sed -ri "s|deb.debian.org|${APT_MIRROR}|g" /etc/apt/sources.list.d/debian.sources 2>/dev/null || \
    sed -ri "s|deb.debian.org|${APT_MIRROR}|g" /etc/apt/sources.list

# Puppeteer 需要的 Chromium 依赖与中文字体
RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates chromium fonts-noto-cjk fonts-noto-color-emoji \
    libnss3 libnspr4 libatk1.0-0 libatk-bridge2.0-0 libcups2 \
    libdrm2 libxkbcommon0 libxcomposite1 libxdamage1 libxfixes3 \
    libxrandr2 libgbm1 libasound2 libpango-1.0-0 libcairo2 \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app
ENV NODE_ENV=production
ENV PUPPETEER_SKIP_DOWNLOAD=true

# 运行期的 node_modules 用构建阶段单独生成的生产依赖：
# 既省一次安装，也避免 runtime 里再联网拉 better-sqlite3 预编译包。
COPY --from=build /prod/node_modules ./node_modules
COPY package.json package-lock.json ./

# 构建产物与静态资源
COPY --from=build /app/out ./out
# 题库与音频（build/bank.db 约 36MB，build/audio 约 27MB）
COPY --from=build /app/build ./build
# 汉字笔画数据（服务端读取）
COPY --from=build /app/node_modules/hanzi-writer-data ./build/node_modules/hanzi-writer-data

ENV STUDY_DATA_DIR=/app/data
ENV STUDY_BUNDLED_DIR=/app/build
ENV PORT=3000
ENV HOST=0.0.0.0
# 使用系统 Chromium，避免 Puppeteer 首次运行再下载
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium

VOLUME ["/app/data"]
EXPOSE 3000

# 宿主可能以任意 uid 运行容器（fnOS 下数据目录属主是 nobody 65534），
# 这里放开只读权限并让数据目录可写，避免 EACCES。
RUN mkdir -p /app/data \
  && chmod -R a+rX /app/out /app/build \
  && chmod a+rwX /app/data

USER node
# 用 Chromium 系统包，避免 Puppeteer 首次运行再下载
CMD ["node", "out/main/server.js"]
