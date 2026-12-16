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

const title = 'kintoneとExcelの違いと使い分け｜移行を決める5つの目安';
// 画面の見出しには地域名を出さない（地域名はtitleとmetaだけ）
const pageTitle = 'kintoneとExcelの使い分け（移行の判断のしかた）';
const description = '愛知・東海の中小企業向けに、kintoneとExcelの違いと使い分けを解説します。Microsoft 365の共同編集で足りる場面、kintoneへ移すかを決める5つの目安、料金とコースの選び方、Excelの表を読み込む前の準備と上限、移したあともExcelを使う場面をまとめました。';
const canonical = 'https://www.arcle.net/articles/kintone-vs-excel';
const published = '2026-12-17';
const modified = '2026-12-17';
const faqs = [
  { q: '社員が5人しかいません。kintoneは割高になりますか？', a: 'kintoneの料金ページでは、ライトコースとスタンダードコースの最小契約ユーザー数が10ユーザーとされています。5人で使う場合も10ユーザー分の料金がかかるため、1人あたりの負担は大きくなります。先にMicrosoft 365のExcelの共同編集で解決しないかを確かめるのがおすすめです。' },
  { q: 'Excelのマクロや関数は、kintoneにそのまま移せますか？', a: '移せません。Excelファイルからアプリを作るときは、数式の計算結果の値だけが読み込まれます。kintoneにも計算のフィールドがあり、SUMやIFなどの関数を使えますが、式は作り直す必要があります。マクロで行っている処理は、kintoneの標準機能で代わりになるかを1つずつ確かめてください。' },
  { q: 'kintoneに移したあと、元のExcelファイルはどうすればよいですか？', a: '移した日の状態で保管し、更新しないようにします。ファイル名に「移行済み」と日付を入れ、読み取り専用の場所へ移しておくと、誤って古いファイルに入力することを防げます。' }
];
const heading = ac.h2.data;
const paragraph = ac.p;
const subheading = ac.h3;
const cell = 'p-4 border-t-2 border-[#111]/20';
const rowHead = `${cell} text-left font-bold text-sumi`;

const ArticleKintoneVsExcel: React.FC = () => {
  const service = services.find((item) => item.key === 'data')!;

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
      <PageHeader en="Articles" title={pageTitle} service="data" compact image={comicIllust('svc-data')} imageMode="panel" crumbs={[{ label: 'お役立ち記事', href: '/articles' }, { label: pageTitle }]} />
      <article className={ac.article}>
        <div className={ac.sheet}>
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <span className={ac.tag.data}>データ活用</span>
            <time dateTime={published} className={ac.dateJa}>公開日 {published}</time>
            <time dateTime={modified} className={ac.dateJa}>更新日 {modified}</time>
          </div>
          <ArticleSummary service="data">kintoneは、複数の人が1件ずつ記録を入力・更新し、見せる範囲や承認の流れを決めて管理する業務に向いています。Excelは、集計や試算のように表を組み立てて考える作業に向いています。同時に入力する人数、1件ずつの記録か、見せる範囲、承認の有無、10ユーザー分からの費用の5つで判断します。Microsoft 365の共同編集で足りるなら、Excelのままでも構いません。</ArticleSummary>
          <p className="text-[#30343F] leading-[2] mb-8">「案件の一覧をExcelで共有しているが、誰かが開いていると入力できない」「最新のファイルがどれか分からない」。こうした悩みから、kintone（キントーン）への移行を考える会社があります。この記事では、kintoneとExcelの違い、移すかどうかを決める5つの目安、料金とコースの選び方、Excelの表を読み込む前の準備、移したあともExcelを使う場面を順に説明します。</p>

          <ArticleToc service="data" items={[{"id":"sec-1","label":"kintoneとExcelの違い：データの置き方と使い方"},{"id":"sec-2","label":"Excelで困る場面と、共同編集で足りる場合"},{"id":"sec-3","label":"kintoneに移すかを決める5つの目安"},{"id":"sec-4","label":"kintoneの料金とコースの選び方"},{"id":"sec-5","label":"Excelからkintoneへ移す前の準備と手順"},{"id":"sec-6","label":"移したあともExcelを使う場面"},{"id":"sec-7","label":"まとめ：記録はkintone、集計と試算はExcel"},{"id":"faq","label":"よくある質問"}]}/>

          <h2 id="sec-1" className={heading}>1. kintoneとExcelの違い：データの置き方と使い方</h2>
          <p className={paragraph}>Excelは表計算ソフトで、1つのファイルにデータと計算式と見た目をまとめて持ちます。関数やグラフで自由に集計や試算ができる反面、表の形や入力のしかたは作った人に任されます。</p>
          <p className={paragraph}>kintoneは、サイボウズが提供するクラウドの業務アプリの作成サービスです。「アプリ」と呼ぶ入れ物に、案件や問い合わせなどの記録を1件ずつためます。1件の記録を「レコード」、記録の中の項目を「フィールド」と呼びます。社員はブラウザやスマホから、クラウド上の同じデータを見て入力します。</p>
          <p className={paragraph}>Excelは「表を作って考える道具」、kintoneは「決まった形で記録をためて、みんなで使う道具」です。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="kintoneとExcelの違い（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[640px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>kintoneとExcelの主な違い</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">観点</th><th scope="col" className="p-4 text-left">Excel</th><th scope="col" className="p-4 text-left">kintone</th></tr></thead>
              <tbody>
                {[
                  ['データの置き場所', 'ファイルごと。コピーすると版が増える', 'クラウド上の1か所'],
                  ['複数人での入力', '保存場所と版によって変わる（2章）', 'ブラウザやスマホから同時に入力できる'],
                  ['入力の形', '自由。人によって書き方が変わりやすい', 'フィールドの種類（数値、日付、選択肢など）で決まる'],
                  ['見せる範囲', 'ファイルやシート単位が中心', 'アプリ・レコード・フィールドごとに設定できる'],
                  ['変更の記録', '保存場所のバージョン履歴に頼る', 'レコードごとに、いつ誰が何を変えたかが残る'],
                  ['承認の流れ', '標準ではない。メールなどで別に回す', 'プロセス管理で申請から承認までを設定できる'],
                  ['集計・試算', '関数、ピボットテーブル、グラフで自由にできる', '集計とグラフはできるが、自由度はExcelより低い'],
                  ['費用', 'Microsoft 365などの契約に含まれることが多い', '1ユーザーあたりの月額。最小契約は10ユーザー']
                ].map(([label, excel, kintone]) => <tr key={label}><th scope="row" className={rowHead}>{label}</th><td className={cell}>{excel}</td><td className={cell}>{kintone}</td></tr>)}
              </tbody>
            </table>
          </div>

          <h2 id="sec-2" className={heading}>2. Excelで困る場面と、共同編集で足りる場合</h2>
          <p className={paragraph}>Excelで困りごとが起きやすいのは、複数の人が同じ表に入力するときです。ファイルサーバーに置いたブックは、誰かが開いている間、ほかの人は読み取り専用になることがあります。メールで回したりコピーしたりすると「最新版」が何通りもでき、古いファイルで上書きする事故も起こります。</p>
          <h3 className={subheading}>Microsoft 365のExcelなら同時に編集できる</h3>
          <p className={paragraph}>ただし、この悩みはkintoneでなくても解決できる場合があります。Microsoftのサポートページによると、OneDrive、OneDrive for Business、SharePoint Onlineに保存したブックは、複数の人が同時に編集できます。これを「共同編集」と呼びます。Microsoft 365のExcel、Excel for the web、スマホのExcelアプリなどが対応し、ファイルは.xlsx、.xlsm、.xlsb形式である必要があります。</p>
          <p className={paragraph}>OneDriveやSharePointに置いたファイルは、バージョン履歴から以前の状態に戻すこともできます。Microsoft 365を契約済みなら、まず表をこれらの保存場所へ移し、共同編集で解決するかを試すのが近道です。</p>
          <h3 className={subheading}>共同編集では足りない場面</h3>
          <p className={paragraph}>共同編集で解決するのは「同時に開けない」「版が増える」問題です。次の悩みは残りやすくなります。</p>
          <ul className="list-disc pl-6 text-[#30343F] leading-[2] space-y-2">
            <li>入力のしかたが人によって違い、日付や取引先名の書き方がそろわない</li>
            <li>誰がいつどの行を変えたのか分かりにくい</li>
            <li>担当者ごとに、見せてよい列や行が違う</li>
            <li>承認の流れがあり、どこで止まっているかを追いたい</li>
          </ul>
          <p className={`${paragraph} mt-4`}>これらが日々の手間につながっているなら、kintoneを比べる意味があります。</p>

          <h2 id="sec-3" className={heading}>3. kintoneに移すかを決める5つの目安</h2>
          <p className={paragraph}>移すかどうかは、会社全体ではなく「表1つ」単位で考えます。いま困っている表を1つ選び、5つの目安に当てはめてください。kintone寄りの答えが3つ以上なら、無料のお試しで比べる価値があります。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="kintoneに移すかを決める5つの目安（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[680px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>kintoneに移すかを決める5つの目安</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">目安</th><th scope="col" className="p-4 text-left">kintone寄り</th><th scope="col" className="p-4 text-left">Excelのままでよい</th></tr></thead>
              <tbody>
                {[
                  ['1. 入力する人と場所', '3人以上が日常的に入力する。外出先からも入力したい', '入力は1〜2人で、社内のパソコンだけで済む'],
                  ['2. データの形', '案件、問い合わせ、日報など、1件ずつ記録が増えていく', '予算表や見積もりの試算など、表の形そのものを考える'],
                  ['3. 見せる範囲', '人や部署によって見せてよい記録や項目が違う', '全員に全部を見せてよい'],
                  ['4. 承認の流れ', '申請・確認・承認の順番があり、止まっている場所を追いたい', '承認はない、または口頭で済む'],
                  ['5. 費用', '10ユーザー分の月額より、減る手間のほうが大きい', '利用者が少なく、月額に見合う効果が見込めない']
                ].map(([label, k, e]) => <tr key={label}><th scope="row" className={rowHead}>{label}</th><td className={cell}>{k}</td><td className={cell}>{e}</td></tr>)}
              </tbody>
            </table>
          </div>
          <h3 className={subheading}>目安1〜2：入力する人とデータの形</h3>
          <p className={paragraph}>kintoneが向くのは、複数の人が同じ形の記録を日々足していく業務です。たとえば、案件管理、問い合わせの受付記録、設備の点検記録などです。1人で表を組み替えながら考える作業は、Excelのほうが速く進みます。</p>
          <h3 className={subheading}>目安3〜4：見せる範囲と承認の流れ</h3>
          <p className={paragraph}>kintoneでは、アプリ、レコード、フィールドのそれぞれにアクセス権を設定できます。たとえば「原価の項目は管理職だけが見られる」といった分け方です。プロセス管理という機能で、申請から承認までの流れも設定できます。レコードの変更履歴が残り、過去の状態に戻すこともできます。</p>
          <h3 className={subheading}>目安5：費用に見合うか</h3>
          <p className={paragraph}>入力のやり直しや確認にかかる時間を1か月ほど記録しておくと、次の章の月額と比べやすくなります。</p>

          <h2 id="sec-4" className={heading}>4. kintoneの料金とコースの選び方</h2>
          <p className={paragraph}>kintoneの料金ページ（2026年12月17日に確認）では、コースごとの1ユーザーあたりの月額（税抜）は次のとおりです。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="kintoneのコースと料金（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[640px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>kintoneのコースの主な違い（税抜）</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">コース</th><th scope="col" className="p-4 text-left">1ユーザーの月額</th><th scope="col" className="p-4 text-left">最小契約ユーザー数</th><th scope="col" className="p-4 text-left">主な違い</th></tr></thead>
              <tbody>
                {[
                  ['ライト', '1,000円', '10ユーザー', 'アプリは200まで。プラグインやJavaScriptでのカスタマイズ、外部サービスとの連携、APIは使えない'],
                  ['スタンダード', '1,800円', '10ユーザー', 'アプリは1,000まで。プラグインやカスタマイズ、外部サービスとの連携が使える'],
                  ['ワイド', '3,000円', '1,000ユーザー', '大規模な組織向けの機能が加わる']
                ].map(([label, price, min, note]) => <tr key={label}><th scope="row" className={rowHead}>{label}</th><td className={cell}>{price}</td><td className={cell}>{min}</td><td className={cell}>{note}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>ライトとスタンダードは最小契約ユーザー数が10ユーザーのため、たとえば6人で使う場合も10ユーザー分の料金になります。この場合の月額は、ライトで10,000円、スタンダードで18,000円（税抜）です。最新の料金と条件は、契約前に公式サイトで確認してください。</p>
          <h3 className={subheading}>ライトとスタンダードの分かれ目</h3>
          <p className={paragraph}>分かれ目は、ほかのサービスとつなぐかどうかです。外部のサービスとデータをやり取りしたい場合や、プラグインを使いたい場合はスタンダードが必要です。標準の機能で記録と共有ができれば十分なら、ライトから始める選び方もあります。</p>
          <p className={paragraph}>無料のお試しは30日間で、延長はできません。お試しできるのはスタンダードコースです。移す表と試す人を先に決めておきましょう。</p>

          <h2 id="sec-5" className={heading}>5. Excelからkintoneへ移す前の準備と手順</h2>
          <p className={paragraph}>kintoneには、Excelファイルを読み込んでアプリを作る機能があります。表の作りによってはうまく読み込めないため、先に次の点を確かめてください。</p>
          <h3 className={subheading}>読み込む前のチェックリスト</h3>
          <ul className="list-disc pl-6 text-[#30343F] leading-[2] space-y-2">
            <li>1行が1件の記録になっている（1件が2行にまたがっていない）</li>
            <li>見出しは1行だけで、セルの結合をしていない</li>
            <li>空白の列やメモ書きの行を消した</li>
            <li>日付や取引先名などの書き方をそろえた</li>
            <li>読み込むシートは1つだけに決めた</li>
            <li>パスワードの保護を外した</li>
            <li>ファイルの形式は.xlsx（Excel 2007以降の形式）にした</li>
          </ul>
          <p className={`${paragraph} mt-4`}>kintoneのヘルプによると、Excelの数式は読み込まれず、計算結果の値だけが入ります。計算が必要な項目は、SUM、IF、ROUNDなどの関数が使える計算のフィールドで作り直します。</p>
          <h3 className={subheading}>ファイルの大きさの上限</h3>
          <p className={paragraph}>Excelファイルからアプリを作れるのは、最大1MB、1,000行、500列までのファイルです。これを超える場合は、ファイルをCSV形式で保存して読み込む方法があります。CSVファイルなら、100MB、10万行までのデータからアプリを作れます。最初の1,000行でアプリを作り、残りをあとから読み込む方法もあります。</p>
          <h3 className={subheading}>移す手順</h3>
          <ol className="list-decimal pl-6 text-[#30343F] leading-[2] space-y-3">
            <li><strong className="text-sumi">移す表を1つ決める：</strong>3章の目安でkintone寄りの答えが多い表を選びます。</li>
            <li><strong className="text-sumi">表を整える：</strong>チェックリストに沿って、コピーしたファイルで整えます。</li>
            <li><strong className="text-sumi">フィールドの種類を確かめて読み込む：</strong>読み込むときに、列ごとに「文字列」「数値」「日付」「ドロップダウン」などの種類を選びます。アプリを作ったあとはフィールドの種類を変えられないため、ここは時間をかけて確かめます。</li>
            <li><strong className="text-sumi">入力画面と一覧を整える：</strong>項目の並びを整え、よく使う絞り込みの一覧とアクセス権を設定します。</li>
            <li><strong className="text-sumi">数人で試してから切り替える：</strong>入力する人に1〜2週間使ってもらい、迷った点を直します。切り替える日を決め、以降はExcelに入力しないことを全員に伝えます。</li>
          </ol>
          <p className={`${paragraph} mt-4`}>切り替えがあいまいだと、両方に入力が続き、どちらが正しいか分からなくなります。元のExcelファイルは名前に「移行済み」と日付を付け、更新しない場所へ移します。</p>

          <h2 id="sec-6" className={heading}>6. 移したあともExcelを使う場面</h2>
          <p className={paragraph}>kintoneにも集計してグラフにする機能がありますが、細かい分析や「もし単価を上げたら」といった試算はExcelのほうが得意です。記録はkintoneにため、考える作業はExcelで行う分担がおすすめです。</p>
          <h3 className={subheading}>kintoneから書き出してExcelで集計する</h3>
          <p className={paragraph}>kintoneのレコードはCSVファイルに書き出せます。Excelのピボットテーブルで月別や担当者別に集計できます。毎月同じ集計なら、Power BIなどで自動更新のダッシュボードにする方法もあります。</p>
          <h3 className={subheading}>Excelで直したデータをまとめて戻す</h3>
          <p className={paragraph}>反対に、Excelでまとめて直したデータをkintoneへ戻すこともできます。対応する形式は、Excel（.xlsx）、CSV、TXT、TSVです。上限は、Excelファイルが1MB・1,000行まで、CSVなどが100MB・10万行までです。既存のレコードを更新するときは、どの項目で記録を見分けるか（更新キー）を指定します。</p>
          <p className={paragraph}>ヘルプでは、まずアプリから書き出したファイルを編集して読み込む流れがすすめられています。書き出したファイルは変更前の控えとして残しましょう。</p>
          <div className={ac.promo}>
            <img src={promoHeroSrc} alt="" className={ac.promoHero} loading="lazy" />
            <span aria-hidden="true" className={ac.promoLabel}>ARCLE TIP!</span>
            <p className={ac.promoTitle}>ためたデータを毎月の数字につなげたい方へ</p>
            <p className={paragraph}>Arcleのデータ活用支援では、Excelや既存システムのデータから自動で更新されるダッシュボードを、まず1つのテーマ（売上など）で作るところから支援しています。初回のご相談とお見積もりは無料です。</p>
            <a href={service.href} className="inline-flex items-center gap-2 text-svc-data font-bold hover:underline underline-offset-4">データ活用支援の内容を確認する<ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
          </div>

          <h2 id="sec-7" className={heading}>まとめ：記録はkintone、集計と試算はExcel</h2>
          <p className={paragraph}>kintoneは、複数の人が1件ずつ記録を入力し、見せる範囲や承認の流れを決めて管理する業務に向いています。Excelは、集計や試算のように表を組み立てて考える作業に向いています。同時に入力できないことだけが悩みなら、Microsoft 365の共同編集で解決することもあります。移すかどうかは表1つごとに5つの目安で判断します。まずは困っている表を1つ選び、1行1件に整えるところから始めてみてください。</p>

          <section className="mt-14">
            <h2 id="faq" className={heading}>よくある質問</h2>
            <div className={ac.faq}>
              {faqs.map((faq) => <div key={faq.q}><h3 className={ac.faqQ}>{faq.q}</h3><p>{faq.a}</p></div>)}
            </div>
          </section>
          <ArticleSources service="data" items={[
            { label: 'サイボウズ「kintone 料金」', url: 'https://kintone.cybozu.co.jp/price/' },
            { label: 'サイボウズ「kintone 基本機能」', url: 'https://kintone.cybozu.co.jp/feature/basic/' },
            { label: 'kintone ヘルプ「Excelファイルからアプリを作成する」', url: 'https://jp.kintone.help/k/ja/user/create_app/app_csv/add_app_excel' },
            { label: 'kintone ヘルプ「Excelファイルが1MB、1,000行、500列の制限を超える場合の対処方法」', url: 'https://jp.kintone.help/k/ja/user/create_app/app_csv/substitute_app_excel' },
            { label: 'kintone ヘルプ「レコード登録・上書き用のファイルの記載形式」', url: 'https://jp.kintone.help/k/ja/app/data/import_records/create_csv' },
            { label: 'kintone ヘルプ「ファイルを読み込むまでの流れ」', url: 'https://jp.kintone.help/k/ja/app/data/import_records/recordupdate_bulk' },
            { label: 'kintone ヘルプ「ファイルにデータを書き出す」', url: 'https://jp.kintone.help/k/ja/app/data/export/data_export' },
            { label: 'kintone ヘルプ「演算子と関数の一覧」', url: 'https://jp.kintone.help/k/ja/app/form/autocalc/basic_error/autocalc_format' },
            { label: 'kintone ヘルプ「レコードの変更履歴を確認する/過去のバージョンに戻す」', url: 'https://jp.kintone.help/k/ja/app/history/whatshistory' },
            { label: 'kintone ヘルプ「フィールドにアクセス権を設定する」', url: 'https://jp.kintone.help/k/ja/app/rights/field_rights' },
            { label: 'Microsoft サポート「共同編集を使用して Excel ブックで同時に共同作業を行う」', url: 'https://support.microsoft.com/ja-jp/excel/get-started/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring' }
          ]}/>
          <ArticleWorks service="data"/>
          <section className={ac.related}>
            <h2 className={ac.h2Flat.data}>関連記事</h2>
            <div className="space-y-3">
              <a href="/articles/sales-data-visualization-first-steps" className={ac.relatedLink}>売上データの見える化を始める手順</a>
              <a href="/articles/excel-report-automation-power-bi" className={ac.relatedLink}>Excel集計を自動化する｜Power BIで月次報告</a>
              <a href="/articles" className={ac.allLink}>記事一覧を見る</a>
            </div>
          </section>
          <section className={ac.svcBox.data}>
            <h2 className={ac.svcTitle}>関連サービス</h2>
            <a href={service.href} className={ac.svcBtn}>{service.name}を詳しく見る<ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
          </section>
          <p className={ac.author}>この記事を書いた人：栗原 勇太（Arcle代表）<br /><a href="/company/message" className="text-svc-data hover:underline underline-offset-4">代表メッセージを見る</a></p>
        </div>
      </article>
      <ContactCta />
    </div>
  );
};

export default ArticleKintoneVsExcel;
