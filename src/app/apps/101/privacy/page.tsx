import { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/layout/PageIntro';
import { companyInfo } from '@/data/company';

export const metadata: Metadata = {
  title: 'プライバシーポリシー（アプリ「1.01」）',
  description: '株式会社オサラロックのiPhone・Mac用アプリ「1.01」での情報の取り扱いについて定めています。',
};

const h2 = 'text-2xl font-bold text-primary mb-6 mt-12';
const p = 'text-neutral-700 leading-relaxed mb-6';
const li = 'list-disc list-inside text-neutral-700 space-y-2 mb-6';

const rows: [string, string, string][] = [
  [
    '体重・体脂肪率・ウエスト、食事、運動、目標、プラン、性別・生まれた年・身長',
    '記録の表示、消費カロリーの計算、プランの計算',
    '端末の中。iCloudを使っている場合は、利用者ご本人のiCloudにも保存し、ご本人の端末どうしで同期します',
  ],
  ['体の写真・食事の写真', '記録と見比べ', '同上'],
  [
    'ヘルスケアの歩数・アクティブエネルギー（iPhoneのみ・読み取りだけ）',
    '歩数の表示と、消費カロリーの計算',
    'そのiPhoneの中だけ。iCloudや当社、ほかの会社には送りません。ヘルスケアに書きこむこともしません',
  ],
  ['カメラ', '体や食事の写真、バーコード、栄養成分表示の読み取り', '栄養成分表示の文字の読み取りは端末の中で行います'],
  ['通知', '決めた時刻に記録のお知らせを出す', '端末の中だけで予約します'],
];

export default function App101PrivacyPage() {
  return (
    <div className="flex flex-col">
      <PageIntro eyebrow="App" title="プライバシーポリシー" description="アプリ「1.01」での情報の取り扱いについて定めています。" />

      <section className="section-space bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="editorial-prose max-w-none">
            <div className="text-sm text-neutral-600 mb-8">制定日：2026年12月8日</div>

            <p className={p}>
              株式会社オサラロック（以下「当社」）は、iPhone・Mac用アプリ「1.01」（以下「本アプリ」）での情報の取り扱いを、次のとおり定めます。
            </p>

            <h2 className={h2}>1. 当社が集める情報</h2>
            <p className={p}>
              本アプリは、利用者の情報を当社のサーバーに送りません。アカウント登録、広告、利用状況の解析（アクセス解析）も使っていません。当社が利用者の記録を見ることはできません。
            </p>

            <h2 className={h2}>2. 本アプリが端末の中で使う情報</h2>
            <div className="grid gap-4 mb-6">
              {rows.map(([a, b, c]) => (
                <div key={a} className="rounded-md border border-neutral-200 bg-neutral-50 p-5">
                  <p className="font-bold text-neutral-800 leading-relaxed mb-3">{a}</p>
                  <dl className="grid gap-2 text-sm text-neutral-700 leading-relaxed sm:grid-cols-[7rem_1fr]">
                    <dt className="font-bold text-neutral-500">使い方</dt>
                    <dd>{b}</dd>
                    <dt className="font-bold text-neutral-500">保存する場所</dt>
                    <dd>{c}</dd>
                  </dl>
                </div>
              ))}
            </div>
            <p className={p}>ヘルスケアから読んだ情報を、広告や販売、ほかの目的に使うことはありません。</p>

            <h2 className={h2}>3. 外に送る情報</h2>
            <ul className={li}>
              <li>
                バーコードで食品をさがすとき：読み取ったバーコードの番号だけを、食品データベース「Open Food Facts」（https://world.openfoodfacts.org/）に送り、栄養の数字を受け取ります。お名前や記録、写真は送りません。Open Food Factsでの扱いは、同サービスのプライバシーポリシーをご覧ください。
              </li>
              <li>iCloud：同期はAppleのiCloud（利用者ご本人のプライベートな保存場所）を通ります。当社はその中身を見られません。</li>
            </ul>

            <h2 className={h2}>4. 情報の削除</h2>
            <ul className={li}>
              <li>記録や写真は、本アプリの中でいつでも消せます（消したものは元に戻せません）。</li>
              <li>本アプリを消すと、その端末の中の記録も消えます。</li>
              <li>iCloudに保存された分は、iPhoneの「設定」→ご自分の名前→「iCloud」→「ストレージを管理」から消せます。</li>
              <li>ヘルスケアの読み取りの許可は、「設定」→「ヘルスケア」→「データアクセスとデバイス」から、いつでも取り消せます。</li>
            </ul>

            <h2 className={h2}>5. 年齢について</h2>
            <p className={p}>
              本アプリは、18歳未満の方（またはその可能性がある方）には、体重を減らす・増やす計画を出しません。20歳未満の方には、お酒に関する提案を出しません。
            </p>

            <h2 className={h2}>6. 医療についての注意</h2>
            <p className={p}>
              本アプリの数字や計画は、一般的な計算式にもとづく目安です。病気の診断や治療をするものではありません。持病のある方、妊娠中・授乳中の方、治療中の方は、体重を変える前に医師にご相談ください。
            </p>

            <h2 className={h2}>7. 第三者のデータ</h2>
            <ul className={li}>
              <li>食品の数字：文部科学省「日本食品標準成分表（八訂）増補2023年」を使っています。</li>
              <li>バーコードの食品：Open Food Facts（Open Database License）のデータを使っています。</li>
            </ul>

            <h2 className={h2}>8. このポリシーの変更</h2>
            <p className={p}>内容を変えるときは、このページでお知らせします。</p>

            <h2 className={h2}>9. お問い合わせ</h2>
            <div className="mt-4 rounded-md border border-primary/15 bg-neutral-50 p-6">
              <p className="text-neutral-700 mb-2"><strong>会社名：</strong>{companyInfo.name}</p>
              <p className="text-neutral-700"><strong>メールアドレス：</strong>{companyInfo.email}</p>
            </div>
            <p className="text-neutral-700 leading-relaxed mt-8">
              <Link href="/apps/101/support" className="underline">アプリ「1.01」のサポート</Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
