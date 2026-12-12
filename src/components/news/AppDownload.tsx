import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { NewsApp } from '@/data/news';

// Apple公式の「App Storeからダウンロード」バッジ(日本語・黒)。Appleのマーケティングツールが配信するものをそのまま表示する
const APP_STORE_BADGE =
  'https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/ja-jp?releaseDate=1765497600';

export function AppScreenshots({ app }: { app: NewsApp }) {
  return (
    <section aria-labelledby="app-screens-title" className="mt-4">
      <h2 id="app-screens-title">ゲームの画面</h2>
      <div className="-mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0">
        {app.screenshots.map((shot) => (
          <figure key={shot.src} className="w-[58%] shrink-0 snap-start sm:w-auto">
            <div className="overflow-hidden rounded-[1.4rem] border border-neutral-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
              <Image
                src={shot.src}
                alt={shot.alt}
                width={600}
                height={1304}
                sizes="(max-width: 640px) 58vw, 180px"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 text-center text-xs font-semibold leading-5 text-neutral-600">
              {shot.alt}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function AppDownload({ app }: { app: NewsApp }) {
  return (
    <section
      aria-labelledby="app-download-title"
      className="mt-14 overflow-hidden rounded-[2rem] border border-neutral-200 bg-gradient-to-b from-neutral-50 to-neutral-100"
    >
      <div className="grid items-center gap-10 px-6 py-10 sm:px-10 md:grid-cols-[1fr_auto] md:gap-12 md:py-12">
        <div>
          <p className="text-xs font-bold tracking-[0.14em] text-neutral-500">DOWNLOAD</p>
          <h2 id="app-download-title" className="mt-3 text-2xl font-bold text-primary">
            アプリをダウンロード
          </h2>
          <div className="mt-7 flex items-center gap-4">
            <Image
              src={app.icon}
              alt=""
              width={72}
              height={72}
              className="h-[72px] w-[72px] rounded-[1.1rem] border border-neutral-200 shadow-sm"
            />
            <div>
              <p className="text-base font-bold leading-6 text-primary">{app.name}</p>
              <p className="mt-1 text-xs font-semibold text-neutral-500">株式会社オサラロック</p>
              <p className="mt-1 text-xs font-semibold text-neutral-500">無料 ・ iPhone</p>
            </div>
          </div>
          <p className="mt-7 hidden text-sm leading-7 text-neutral-600 md:block">
            スマートフォンのカメラでQRコードを読み取ると、App Storeのページが開きます。
          </p>
          <p className="mt-7 text-sm leading-7 text-neutral-600 md:hidden">
            下のボタンから、App Storeのページが開きます。
          </p>
          {app.webUrl && (
            <a
              href={app.webUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary underline-offset-4 hover:underline"
            >
              PC・Androidの方は、Web版はこちら
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>

        <div className="flex flex-col items-center">
          <div className="hidden rounded-[1.6rem] bg-white p-5 shadow-[0_12px_36px_rgba(0,0,0,0.12)] md:block">
            <Image
              src={app.qr}
              alt="App StoreのページにつながるQRコード"
              width={496}
              height={496}
              className="h-40 w-40 [image-rendering:pixelated]"
            />
          </div>
          <a
            href={app.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-0 inline-block transition-opacity hover:opacity-80 md:mt-5"
            aria-label={`${app.name}をApp Storeからダウンロード`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={APP_STORE_BADGE} alt="App Storeからダウンロード" width={147} height={54} className="h-[54px] w-auto" />
          </a>
        </div>
      </div>
    </section>
  );
}
