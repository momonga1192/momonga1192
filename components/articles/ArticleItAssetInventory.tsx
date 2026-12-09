import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import { ContactCta, PageHeader, comicIllust } from '../next/parts';
import { services } from '../next/theme';
import { ac, promoHeroSrc } from './articleComic';
import ArticleWorks from '../works/ArticleWorks';
import ArticleToc from './ArticleToc';
import ArticleSummary from './ArticleSummary';
import ArticleSources from './ArticleSources';

const title = 'IT資産管理台帳の作り方｜Excelで始める5つの手順と項目の例';
// 画面の見出しには地域名を出さない（地域名はtitleとmetaだけ）
const pageTitle = 'IT資産管理台帳の作り方（少人数の会社向け）';
const description = '愛知・東海の中小企業向けに、IT資産管理台帳の作り方を解説します。パソコン、ネットワーク機器、クラウドサービス、ドメインと管理者の4つのシートの項目例、Excelで作る5つの手順、Microsoft 365・Google Workspaceとの突き合わせ、更新のルールをまとめました。';
const canonical = 'https://www.arcle.net/articles/it-asset-inventory-sme';
const published = '2026-12-10';
const modified = '2026-12-10';
const faqs = [
  { q: 'パソコンが10台ほどの会社でも、IT資産管理台帳は必要ですか？', a: '台数が少なくても、作っておくと困る場面が減ります。少人数の会社ほど、ITのことを1人が覚えているだけになりやすいためです。最初はパソコンとクラウドサービスの2つのシートだけでも構いません。' },
  { q: '台帳にパスワードも書いておけば便利ではないですか？', a: 'おすすめしません。台帳は多くの人が見るファイルなので、パスワードを書くと、ファイルが転送や印刷で広がったときに誰でも管理画面に入れてしまいます。台帳には「パスワードの保管場所」だけを書き、パスワードそのものは、限られた人だけが開けるパスワード管理ツールなどに置きます。' },
  { q: '会計の固定資産台帳があれば、IT資産管理台帳は要りませんか？', a: '目的が違うため、別に作ることをおすすめします。固定資産台帳は会計と税務のための記録で、誰がどのパソコンを使っているかや、クラウドサービスの契約は載りません。管理番号を共通にしておくと、2つの台帳を照らし合わせやすくなります。会計上の扱いは税理士に確認してください。' },
  { q: 'リースのパソコンや、社員の私物のスマホも台帳に載せますか？', a: 'リースの機器は、返却の期限があるため必ず載せ、「リース」と分かるようにしておきます。私物のスマホで会社のメールなどを使っている場合は、「誰の私物で会社の何を使っているか」を記録しておくと、退職のときに確かめやすくなります。' }
];
const heading = ac.h2.josys;
const paragraph = ac.p;
const subheading = ac.h3;
const link = 'text-svc-josys underline underline-offset-4';
const cell = 'p-4 border-t-2 border-[#111]/20';
const rowHead = `${cell} text-left font-bold text-sumi`;

const ArticleItAssetInventory: React.FC = () => {
  const service = services.find((item) => item.key === 'josys')!;

  return (
    <div className={ac.page}>
      <Helmet>
        <title>{title} | Arcle</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org', '@type': 'Article', headline: title, description,
          datePublished: published, dateModified: modified,
          author: { '@type': 'Person', name: '栗原 勇太', url: 'https://www.arcle.net/company/message' },
          publisher: { '@type': 'Organization', name: 'Arcle', logo: { '@type': 'ImageObject', url: 'https://www.arcle.net/images/ogp.png' } },
          mainEntityOfPage: canonical, image: 'https://www.arcle.net/images/ogp.png'
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'ホーム', item: 'https://www.arcle.net/' },
            { '@type': 'ListItem', position: 2, name: 'お役立ち記事', item: 'https://www.arcle.net/articles' },
            { '@type': 'ListItem', position: 3, name: title, item: canonical }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((faq) => ({
            '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a }
          }))
        })}</script>
      </Helmet>
      <PageHeader en="Articles" title={pageTitle} service="josys" compact image={comicIllust('svc-josys')} imageMode="panel" crumbs={[{ label: 'お役立ち記事', href: '/articles' }, { label: pageTitle }]} />
      <article className={ac.article}>
        <div className={ac.sheet}>
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <span className={ac.tag.josys}>情シス代行</span>
            <time dateTime={published} className={ac.dateJa}>公開日 {published}</time>
            <time dateTime={modified} className={ac.dateJa}>更新日 {modified}</time>
          </div>
          <ArticleSummary service="josys">少人数の会社のIT資産管理台帳は、ExcelやGoogleスプレッドシートで十分に始められます。パソコンなどの端末、ネットワーク機器、クラウドサービスとライセンス、ドメインと管理者アカウントの4つのシートに分け、実物と管理画面と請求書を突き合わせて埋めます。パスワードは書かず、保管場所だけを書きます。入社・退職・購入・廃棄のたびに更新する担当を決めておくことが、台帳を古くしないいちばんの方法です。</ArticleSummary>
          <p className="text-[#30343F] leading-[2] mb-8">「会社にパソコンが何台あるか、すぐに答えられない」「どのクラウドサービスに毎月いくら払っているか分からない」。IT担当者がいない会社では、こうした状態は珍しくありません。困るのは、パソコンの入れ替えや社員の退職、トラブルのときです。この記事では、ITに詳しくない経営者や総務担当者でも作れるよう、IT資産管理台帳に載せる項目の例と、Excelで作る5つの手順、作ったあとに古くしないためのルールを整理します。</p>

          <ArticleToc service="josys" items={[{"id":"sec-1","label":"IT資産管理台帳とは：少人数の会社こそ要る理由"},{"id":"sec-2","label":"台帳は4つのシートに分ける：項目の例"},{"id":"sec-3","label":"Excelで台帳を作る5つの手順"},{"id":"sec-4","label":"Microsoft 365・Google Workspaceと突き合わせる"},{"id":"sec-5","label":"台帳を古くしない更新のルール"},{"id":"sec-6","label":"Excelで足りなくなったときの目安"},{"id":"sec-7","label":"まとめ：4つのシートを作り、更新の担当を決める"},{"id":"faq","label":"よくある質問"}]}/>

          <h2 id="sec-1" className={heading}>1. IT資産管理台帳とは：少人数の会社こそ要る理由</h2>
          <p className={paragraph}>IT資産管理台帳は、会社が持っているパソコンやスマホ、ルーターなどの機器と、ソフトやクラウドサービスの契約を一覧にした表です。「何が、何台あり、誰が使っていて、いつまで使えるか」を、誰が見ても分かるようにするためのもので、社員が数十人までの会社ならExcelやGoogleスプレッドシートで始められます。</p>
          <p className={paragraph}>少人数の会社では、ITのことを1人の社員が覚えているだけになりがちです。台帳がないと、たとえば次のような場面で手が止まります。</p>
          <ul className="list-disc pl-6 text-[#30343F] leading-[2] space-y-2">
            <li>パソコンを入れ替えたいが、どの機器が古く、保証がいつ切れるのか分からない</li>
            <li>辞めた社員が使っていたパソコンやスマホが、どこにあるか分からない</li>
            <li>クラウドサービスの請求が届くが、誰が使っているのか、解約してよいのか分からない</li>
          </ul>
          <p className={`${paragraph} mt-4`}>会計の「固定資産台帳」と混同されることがありますが、目的が違います。固定資産台帳は会計と税務のための記録です。IT資産管理台帳は、誰がどの機器を使い、どの契約をいつ更新するかを管理する記録で、月額のクラウドサービスのように固定資産台帳には載らないものも対象になります。</p>

          <h2 id="sec-2" className={heading}>2. 台帳は4つのシートに分ける：項目の例</h2>
          <p className={paragraph}>1枚の表にすべてを詰め込むと、機器と契約で必要な欄が違うため、空欄だらけになります。少人数の会社では、次の4つのシートに分けると埋めやすくなります。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="IT資産管理台帳の4つのシートと項目の例（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[680px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>IT資産管理台帳の4つのシートと項目の例</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">シート</th><th scope="col" className="p-4 text-left">載せるもの</th><th scope="col" className="p-4 text-left">項目（列）の例</th></tr></thead>
              <tbody>
                {[
                  ['1. 端末', 'パソコン、タブレット、会社で貸しているスマホ', '管理番号、種類、メーカー・型番、シリアル番号、OS、使っている人、置き場所、購入日、購入かリースか、保証・リースの期限、状態（使用中・予備・修理中・廃棄済み）'],
                  ['2. ネットワーク・周辺機器', 'ルーター、Wi-Fiの機器、NAS（社内の共有ファイルを置く機器）、複合機', '管理番号、名前、メーカー・型番、置き場所、契約先や保守業者、管理画面に入れる人、パスワードの保管場所、購入日、保守契約の期限'],
                  ['3. クラウドサービス・ソフト', 'Microsoft 365、Google Workspace、会計・勤怠などのサービス、買い切りのソフト', 'サービス名、プラン名、契約しているライセンスの数、使っている人、管理者、支払い方法（会社のカードか請求書か）、月額・年額、更新月、解約の条件'],
                  ['4. ドメイン・管理者', '会社のドメイン、ホームページのサーバー、各サービスの管理者アカウント', 'ドメイン名、契約先、名義、更新月、更新の案内が届くアドレス、管理者アカウントを持つ人、多要素認証の確認コードが届く先']
                ].map(([sheet, target, cols]) => <tr key={sheet}><th scope="row" className={rowHead}>{sheet}</th><td className={cell}>{target}</td><td className={cell}>{cols}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>ひな形を探しているなら、IPA（情報処理推進機構）の「中小企業の情報セキュリティ対策ガイドライン」第4.0版にある、付録6「資産管理台帳（サンプル）」が参考になります。Excelのファイルで、情報資産管理台帳、ハードウェア台帳、ソフトウェア台帳、ネットワーク機器台帳などのシートがあります（<a href="https://www.ipa.go.jp/security/guide/sme/about.html" className={link} target="_blank" rel="noopener">IPA：中小企業の情報セキュリティ対策ガイドライン</a>）。</p>
          <p className={paragraph}>IPAのサンプルは、セキュリティの対策を考えることが主な目的で、ハードウェア台帳の欄は名称、製造元、型番、管理番号、管理者名、購入日などです。日々の管理に使うなら、上の表のように「使っている人」「OS」「保証・リースの期限」「状態」を足しておくと、入れ替えや退職のときに役立ちます。</p>
          <p className={paragraph}>OSの欄は、サポートが切れたパソコンを見つけるために入れます。たとえばWindows 10は、2025年10月14日にサポートが終了し、セキュリティ更新プログラムが提供されなくなりました（<a href="https://support.microsoft.com/ja-JP/Windows/Deployment/updates-lifecycle/windows-10-support-has-ended-on-october-14-2025" className={link} target="_blank" rel="noopener">Microsoft サポート：Windows 10 のサポートは 2025 年 10 月 14 日に終了しました</a>）。台帳でOSの列を絞り込めば、入れ替えを急ぐ機器がすぐに分かります。</p>

          <h2 id="sec-3" className={heading}>3. Excelで台帳を作る5つの手順</h2>
          <p className={paragraph}>次の5つの手順で進めると、抜けを減らせます。</p>
          <h3 className={subheading}>手順1：シートと項目を決め、最初に埋める列を絞る</h3>
          <p className={paragraph}>前の章の4つのシートを作り、列の見出しを入れます。まずは「管理番号」「名前・種類」「使っている人」「状態」だけを必ず埋める列と決め、ほかの列は分かる範囲で構いません。「種類」や「状態」の欄は、Excelのドロップダウンリスト（選択肢から選ぶ機能）にすると表記がそろいます。</p>
          <h3 className={subheading}>手順2：管理番号の付け方を決め、機器にラベルを貼る</h3>
          <p className={paragraph}>管理番号は、機器を1台ずつ見分けるための番号です。「PC-001」「NW-001」のように、種類が分かる記号と連番にすると扱いやすくなります。決めた番号は、ラベルプリンターなどで作ったラベルを機器の本体に貼ります。台帳と実物を結び付けるのはこの番号なので、廃棄した機器の番号は使い回さないようにします。</p>
          <h3 className={subheading}>手順3：実物を見て洗い出す</h3>
          <p className={paragraph}>事務所を回り、机の上や棚、倉庫にある機器を1台ずつ記録します。引き出しにしまった予備のパソコンや会議室のパソコンは見落としやすいので注意します。メーカー名・型番・シリアル番号は、本体の裏や底のラベルに書かれていることが多いので、スマホで写真を撮っておくとあとで書き写せます。</p>
          <h3 className={subheading}>手順4：管理画面と請求書で、契約を洗い出す</h3>
          <p className={paragraph}>クラウドサービスは目に見えないため、お金の流れから探します。会社のクレジットカードの明細と、口座から引き落とされている請求を1年分さかのぼり、IT関係の支払いを拾い出します。年額払いのサービスもあるため、1年分を見ます。Microsoft 365やGoogle Workspaceは、管理画面から利用者の一覧を出せます（次の章で説明します）。</p>
          <h3 className={subheading}>手順5：保管場所と更新の担当を決める</h3>
          <p className={paragraph}>できた台帳は、共有のフォルダなど決まった場所に1つだけ置きます。編集できる人は担当者と経営者などに絞り、ほかの人は閲覧だけにします。最後に、誰がいつ更新するかを決めます（5章で説明します）。</p>

          <h2 id="sec-4" className={heading}>4. Microsoft 365・Google Workspaceと突き合わせる</h2>
          <p className={paragraph}>Microsoft 365やGoogle Workspaceを使っているなら、「クラウドサービス」と「管理者」のシートは管理画面の情報と突き合わせて作ります。使われていないアカウントも見つかります。</p>
          <h3 className={subheading}>Microsoft 365の場合</h3>
          <p className={paragraph}>Microsoft 365 管理センターでは、［ユーザー］→［アクティブなユーザー］のページで、ユーザーごとに割り当てているライセンスを確かめられます。製品ごとに誰に割り当てているかを見るときは、［課金情報］→［ライセンス］のページを使います（<a href="https://learn.microsoft.com/ja-jp/microsoft-365/admin/manage/assign-licenses-to-users?view=o365-worldwide" className={link} target="_blank" rel="noopener">Microsoft Learn：ユーザーにライセンスを割り当てる</a>）。契約しているライセンスの数と、実際に割り当てている数、台帳の「使っている人」を並べて見比べます。</p>
          <h3 className={subheading}>Google Workspaceの場合</h3>
          <p className={paragraph}>Google Workspaceの管理コンソールでは、メニューの［ディレクトリ］→［ユーザー］から、ユーザーの一覧をダウンロードできます。形式は、Googleスプレッドシート、CSV、JSONから選べます（<a href="https://knowledge.workspace.google.com/admin/users/advanced/download-a-list-of-users?hl=ja" className={link} target="_blank" rel="noopener">Google Workspace 管理者ヘルプ：ユーザーリストをダウンロードする</a>）。</p>
          <h3 className={subheading}>突き合わせで見るポイント</h3>
          <p className={paragraph}>一覧を並べたら、次の3つを確かめます。</p>
          <ul className="list-disc pl-6 text-[#30343F] leading-[2] space-y-2">
            <li>辞めた人のアカウントが残っていて、ライセンスの料金を払い続けていないか</li>
            <li>契約しているライセンスの数が、使っている人の数より多すぎないか</li>
            <li>管理者の権限を持つ人が1人だけになっていないか。辞めた人が管理者のままになっていないか</li>
          </ul>
          <p className={`${paragraph} mt-4`}>辞めた人のアカウントの止め方は、<a href="/articles/retired-employee-m365-account" className={link}>退職者のMicrosoft 365アカウントの止め方とデータの引き継ぎ</a>で紹介しています。会計や勤怠など、ほかのクラウドサービスも同じように確かめます。</p>
          <div className={ac.promo}>
            <img src={promoHeroSrc} alt="" className={ac.promoHero} loading="lazy" />
            <span aria-hidden="true" className={ac.promoLabel}>ARCLE TIP!</span>
            <p className={ac.promoTitle}>アカウントとライセンスの棚卸しを任せたい方へ</p>
            <p className={paragraph}>Arcleの情シス代行では、アカウント・ライセンスの棚卸しや、Microsoft 365・Google Workspaceのアカウント管理をお手伝いしています。ライトプランは月額3万円〜（税抜）で、IT相談窓口としてメールやチャット、リモート操作でご相談いただけます。訪問でのサポートにも対応しています。</p>
            <a href={service.href} className="inline-flex items-center gap-2 text-svc-josys font-bold hover:underline underline-offset-4">情シス代行の対応内容を確認する<ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
          </div>

          <h2 id="sec-5" className={heading}>5. 台帳を古くしない更新のルール</h2>
          <p className={paragraph}>台帳は作った日から古くなり始めます。古くしないコツは、「思い出したときに直す」のではなく、更新するきっかけを決めておくことです。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="台帳を更新するきっかけと直す欄（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[640px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>台帳を更新するきっかけと直す欄</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">きっかけ</th><th scope="col" className="p-4 text-left">直すシートと欄</th></tr></thead>
              <tbody>
                {[
                  ['社員が入社した', '端末の「使っている人」、クラウドサービスの「使っている人」とライセンスの数'],
                  ['社員が退職した', '返してもらった端末の「状態」を予備に変える。アカウントを止め、ライセンスの数を見直す。管理者だったら「管理者」を書き換える'],
                  ['機器やサービスを買った・契約した', '新しい行を足し、管理番号のラベルを貼る。更新月と支払い方法も書く'],
                  ['機器を廃棄した・サービスを解約した', '行は消さずに「状態」を廃棄済み・解約済みにし、日付と、データを消した方法や廃棄を頼んだ業者を書く'],
                  ['年に1〜2回の棚卸し', '台帳を印刷して事務所を回り、実物と1台ずつ照らし合わせる。管理画面の利用者の一覧とも見比べる']
                ].map(([when, what]) => <tr key={when}><th scope="row" className={rowHead}>{when}</th><td className={cell}>{what}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>入社と退職の手続きのチェックリストに「台帳を直す」の1行を足すと忘れにくくなります。廃棄した機器の行を残すのは、データをどう処分したかをあとで説明できるようにするためです。パソコンを入れ替えるときのデータの消し方は、<a href="/articles/pc-replacement-steps-sme" className={link}>会社のパソコンを入れ替えるときの段取り</a>で紹介しています。</p>
          <p className={paragraph}>台帳は多くの人が見るファイルなので、パスワードは書かず、「パスワードの保管場所」の欄に保管先だけを書きます。パスワードそのものは、限られた人だけが開けるパスワード管理ツールなどに置きます。</p>
          <div className={ac.box}>
            <p className={ac.boxTitle}>台帳ができたかを確かめるチェックリスト</p>
            <ul className="space-y-2 text-[#30343F] leading-[2]">
              {[
                '端末・ネットワーク機器・クラウドサービス・ドメインと管理者の4つのシートがある',
                'すべての機器に管理番号のラベルが貼ってあり、台帳の番号と一致している',
                'クレジットカードの明細と請求を1年分さかのぼり、IT関係の契約をすべて書いた',
                'Microsoft 365やGoogle Workspaceの利用者の一覧と、台帳の「使っている人」が合っている',
                '管理者アカウントを持つ人が2人以上いて、辞めた人が残っていない',
                '台帳にパスワードを書いていない',
                '台帳の置き場所と、更新する担当者が決まっている'
              ].map((item) => <li key={item} className="flex gap-3"><span aria-hidden="true" className={ac.check} />{item}</li>)}
            </ul>
          </div>

          <h2 id="sec-6" className={heading}>6. Excelで足りなくなったときの目安</h2>
          <p className={paragraph}>Excelの台帳は人の手で書き写すため、実物とのずれはどうしても起きます。次のような状態になってきたら、端末の情報を自動で集める専用のIT資産管理ツールを考える時期です。</p>
          <ul className="list-disc pl-6 text-[#30343F] leading-[2] space-y-2">
            <li>端末の台数が増え、年に1〜2回の棚卸しに丸1日以上かかるようになった</li>
            <li>入社や退職、機器の入れ替えが毎月のようにあり、台帳の更新が追いつかない</li>
            <li>事務所の外で使うパソコンが増え、実物を見て確かめるのが難しくなった</li>
          </ul>
          <p className={`${paragraph} mt-4`}>ツールを入れる場合も、台帳で決めた管理番号やシートの分け方は生かせます。まずExcelで一度台帳を作ると、必要な機能がはっきりします。料金や機能はツールごとに違うため、最新の情報は各社の公式サイトで確認してください。</p>
          <p className={paragraph}>反対に、機器の出入りが年に数回なら、Excelの台帳と年に1〜2回の棚卸しで十分に回ります。ただし、台帳を詳しい社員1人に任せきりにすると、その人が辞めたときに同じ問題が起きます。辞めるときの引き継ぎは、<a href="/articles/it-handover-when-staff-leaves" className={link}>ITに詳しい社員が辞めるときの引き継ぎチェックリスト</a>も参考にしてください。</p>

          <h2 id="sec-7" className={heading}>まとめ：4つのシートを作り、更新の担当を決める</h2>
          <p className={paragraph}>IT資産管理台帳は、少人数の会社ならExcelやGoogleスプレッドシートで始められます。端末、ネットワーク・周辺機器、クラウドサービス・ソフト、ドメイン・管理者の4つのシートに分け、管理番号を決めて、実物と管理画面と請求書を突き合わせて埋めます。パスワードは書かずに保管場所だけを書き、入社・退職・購入・廃棄のたびに更新する担当を決めておきます。まずは、会社のクレジットカードの明細1年分から、IT関係の支払いを拾い出すところから始めてみてください。</p>

          <section className="mt-14">
            <h2 id="faq" className={heading}>よくある質問</h2>
            <div className={ac.faq}>
              {faqs.map((faq) => <div key={faq.q}><h3 className={ac.faqQ}>{faq.q}</h3><p>{faq.a}</p></div>)}
            </div>
          </section>
          <ArticleSources service="josys" items={[
            { label: "IPA「中小企業の情報セキュリティ対策ガイドライン」（付録6：資産管理台帳（サンプル））", url: "https://www.ipa.go.jp/security/guide/sme/about.html" },
            { label: "Microsoft サポート「Windows 10 のサポートは 2025 年 10 月 14 日に終了しました」", url: "https://support.microsoft.com/ja-JP/Windows/Deployment/updates-lifecycle/windows-10-support-has-ended-on-october-14-2025" },
            { label: "Microsoft Learn「ユーザーにライセンスを割り当てる」", url: "https://learn.microsoft.com/ja-jp/microsoft-365/admin/manage/assign-licenses-to-users?view=o365-worldwide" },
            { label: "Google Workspace 管理者ヘルプ「ユーザーリストをダウンロードする」", url: "https://knowledge.workspace.google.com/admin/users/advanced/download-a-list-of-users?hl=ja" }
          ]}/>
          <ArticleWorks service="josys"/>
    <section className={ac.related}>
            <h2 className={ac.h2Flat.josys}>関連記事</h2>
            <div className="space-y-3">
              <a href="/articles/it-handover-when-staff-leaves" className={ac.relatedLink}>ITに詳しい社員が辞めるときの引き継ぎチェックリスト</a>
              <a href="/articles/pc-replacement-steps-sme" className={ac.relatedLink}>会社のパソコンを入れ替えるときの段取り（データ移行・設定・廃棄）</a>
              <a href="/articles" className={ac.allLink}>記事一覧を見る</a>
            </div>
          </section>
          <section className={ac.svcBox.josys}>
            <h2 className={ac.svcTitle}>関連サービス</h2>
            <a href={service.href} className={ac.svcBtn}>{service.name}を詳しく見る<ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
          </section>
          <p className={ac.author}>この記事を書いた人：栗原 勇太（Arcle代表）<br /><a href="/company/message" className="text-svc-josys hover:underline underline-offset-4">代表メッセージを見る</a></p>
        </div>
      </article>
      <ContactCta />
    </div>
  );
};

export default ArticleItAssetInventory;
