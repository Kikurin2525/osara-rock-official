import { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/components/layout/PageIntro';
import { companyInfo } from '@/data/company';

export const metadata: Metadata = {
  title: 'サポート（アプリ「1.01」）',
  description: '株式会社オサラロックのiPhone・Mac用アプリ「1.01」のよくある質問とお問い合わせ先です。',
};

const faqs: [string, string][] = [
  [
    'iPhoneとMacで記録がそろいません。',
    '両方で同じApple IDのiCloudにサインインしているか確かめてください。歩数はヘルスケアの情報なので、iPhoneの中だけに置いていて、Macには出ません。',
  ],
  [
    '歩数が出ません。',
    'iPhoneの「設定」→「ヘルスケア」→「データアクセスとデバイス」→「1.01」で、歩数の読み取りを許可してください。',
  ],
  [
    'バーコードで見つからない商品があります。',
    '「袋の表示から入れる」を押して、栄養成分表示を撮るか、数字を手で入れてください。一度入れた商品は、次から「自分の食品」にすぐ出ます。',
  ],
  ['記録を全部消したい。', 'プライバシーポリシーの「4. 情報の削除」をご覧ください。'],
];

export default function App101SupportPage() {
  return (
    <div className="flex flex-col">
      <PageIntro eyebrow="App" title="サポート" description="アプリ「1.01」のよくある質問とお問い合わせ先です。" />

      <section className="section-space bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="editorial-prose max-w-none">
            <h2 className="text-2xl font-bold text-primary mb-6">よくある質問</h2>
            <dl className="space-y-6 mb-12">
              {faqs.map(([q, a]) => (
                <div key={q} className="border-b border-neutral-200 pb-6">
                  <dt className="font-bold text-neutral-800 mb-2">Q. {q}</dt>
                  <dd className="text-neutral-700 leading-relaxed">A. {a}</dd>
                </div>
              ))}
            </dl>

            <h2 className="text-2xl font-bold text-primary mb-6">お問い合わせ</h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              不具合やご意見は、下記のメールアドレスまでお送りください。お使いの機種と、どの画面で何が起きたかを書いていただけますと幸いです。
            </p>
            <div className="rounded-md border border-primary/15 bg-neutral-50 p-6">
              <p className="text-neutral-700 mb-2"><strong>会社名：</strong>{companyInfo.name}</p>
              <p className="text-neutral-700"><strong>メールアドレス：</strong>{companyInfo.email}</p>
            </div>
            <p className="text-neutral-700 leading-relaxed mt-8">
              <Link href="/apps/101/privacy" className="underline">アプリ「1.01」のプライバシーポリシー</Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
