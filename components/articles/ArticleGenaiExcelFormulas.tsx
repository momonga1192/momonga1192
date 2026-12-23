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

const title = 'ChatGPTでExcelの関数を作成する5つのコツ｜マクロの確認も';
// 画面の見出しには地域名を出さない
const pageTitle = '生成AIにExcelの関数やマクロを作ってもらうコツ';
const description = '愛知・東海の中小企業向けに、ChatGPTなどの生成AIでExcelの関数やマクロを作成するコツを解説します。関数とマクロの選び方、伝え方の5つのコツ、そのまま使える指示文、答えの確かめ方、マクロを動かす前の点検表、社内の決めごとをまとめました。';
const canonical = 'https://www.arcle.net/articles/genai-excel-formulas';
const published = '2026-12-24';
const modified = '2026-12-24';
const faqs = [
  { q: '関数を貼り付けたら「#NAME?」と表示されます。どうすればよいですか？', a: '関数名のつづりの間違いや、文字を囲む引用符の抜けがないかを見ます。つづりが正しければ、お使いのExcelにその関数がない可能性があります。たとえばXLOOKUPは、Excel 2016とExcel 2019では使えません。Excelのバージョンを生成AIに伝え、使える関数だけで作り直してもらいましょう。' },
  { q: 'Excelのファイルをそのまま生成AIに渡してもよいですか？', a: '関数やマクロを作ってもらうだけなら、ファイルを渡さなくても頼めます。列の見出しと、架空の値を入れた数行の見本があれば足ります。実際のファイルを渡す場合は、会社が認めたツールとアカウントか、入力してよい情報かを先に確かめてください。' },
  { q: 'プログラミングを知らなくてもマクロを使って大丈夫ですか？', a: '使えますが、中身を分からないまま本番のファイルで動かすのは避けましょう。各行の説明を生成AIに書いてもらい、コピーしたファイルで試し、結果を手計算と比べます。ファイルの削除やメールの送信など、やり直しがきかない処理は、分かる人に見てもらってから使うのが安全です。' }
];
const heading = ac.h2.ai;
const paragraph = ac.p;
const subheading = ac.h3;
const cell = 'p-4 border-t-2 border-[#111]/20';
const rowHead = `${cell} text-left font-bold text-sumi`;
const formula = '=SUMIFS(C:C,B:B,"A社",A:A,">="&DATE(2026,10,1),A:A,"<"&DATE(2026,11,1))';
const formulaPrompt = `Excelの関数を作ってください。

# 環境
・Excel 2019（Windows）

# 表の形（シート名：明細、1行目が見出し）
・A列：売上日（日付）
・B列：取引先（文字）
・C列：金額（数値）

# 見本（架空のデータ）
2026/10/1、A社、10000
2026/10/31、A社、20000
2026/11/1、A社、30000

# やりたいこと
・シート「集計」のB2に、A社の2026年10月分の合計を出す
・見本のデータなら、答えは30000になる

# 守ってほしいこと
・Excel 2019で使える関数だけを使う
・関数の意味を、部分ごとに日本語で説明する
・分からない条件があれば、作る前に質問する`;
const macroPrompt = `Excelのマクロ（VBA）を作ってください。

# 環境
・Microsoft 365のExcel（Windows）

# 表の形（シート名：明細、1行目が見出し）
・A列：売上日、B列：取引先、C列：金額
・行数は毎月変わる

# やりたいこと
1. シート「明細」を取引先ごとに分ける
2. 取引先の名前を付けた新しいシートに、見出しと該当する行を写す
3. 終わったら、作ったシートの数を画面に出す

# 守ってほしいこと
・シート「明細」は書き換えない、消さない
・同じ名前のシートがあれば、何もせずに止めて知らせる
・ファイルの削除、上書き保存、メールの送信はしない
・各行に、何をしているかの説明を日本語で付ける`;

const ArticleGenaiExcelFormulas: React.FC = () => {
  const service = services.find((item) => item.key === 'ai')!;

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
      <PageHeader en="Articles" title={pageTitle} service="ai" compact image={comicIllust('svc-ai')} imageMode="panel" crumbs={[{ label: 'お役立ち記事', href: '/articles' }, { label: pageTitle }]} />
      <article className={ac.article}>
        <div className={ac.sheet}>
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <span className={ac.tag.ai}>生成AI</span>
            <time dateTime={published} className={ac.dateJa}>公開日 {published}</time>
          </div>
          <ArticleSummary service="ai">生成AIに関数やマクロを頼むときは、Excelのバージョン、列の並び、架空の見本と正しい答え、例外の扱いを伝え、説明を付けてもらいながら1つずつ進めます。できた関数は、月の境目や空欄を入れた小さな表で試します。マクロは実行すると元に戻せないため、コピーしたファイルで動かします。顧客名や実際の金額を入力しなくても、頼むことはできます。</ArticleSummary>
          <p className={paragraph}>「この条件に合う金額だけ合計したい」「毎月のシート分けを自動にしたい」。関数の名前が分からなくても、ChatGPTなどの生成AIにやりたいことを書けば、関数やマクロの案が返ってきます。ただし、エラーになることも、動いているのに答えが違うこともあります。この記事では、IT担当者がいない会社でも使えるように、頼み方のコツ、指示文の例、答えの確かめ方、社内で決めておくことを順に説明します。</p>

          <ArticleToc service="ai" items={[{"id": "sec-1", "label": "関数とマクロ、どちらを頼むかを決める"}, {"id": "sec-2", "label": "関数やマクロをうまく作ってもらう5つのコツ"}, {"id": "sec-3", "label": "そのまま使える指示文の例"}, {"id": "sec-4", "label": "できた関数の答えを確かめる"}, {"id": "sec-5", "label": "マクロを動かす前に確かめる"}, {"id": "sec-6", "label": "会社で使うときに決めておくこと"}, {"id": "sec-7", "label": "まとめ：作るのはAI、条件を決めて確かめるのは人"}, {"id": "faq", "label": "よくある質問"}]}/>

          <h2 id="sec-1" className={heading}>1. 関数とマクロ、どちらを頼むかを決める</h2>
          <p className={paragraph}>Excelの作業を楽にする方法は、大きく「関数」と「マクロ」に分かれます。関数は、セルに入れて計算や検索をする式です。マクロは、Excelの操作を自動で行う仕組みで、VBA（Excelに付いているプログラミング言語）で書きます。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="関数とマクロの違い（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[640px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>関数とマクロの違い</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">比べる点</th><th scope="col" className="p-4 text-left">関数</th><th scope="col" className="p-4 text-left">マクロ（VBA）</th></tr></thead>
              <tbody>
                {[
                  ['向いている作業', '合計、条件に合う値の検索、判定など、答えを1つのセルに出す作業', 'シートを分ける、複数のファイルをまとめるなど、操作の繰り返し'],
                  ['元のデータ', '書き換えない', '書き換えたり消したりできる'],
                  ['間違えたとき', '式を直せばよい', '元に戻すボタンでは戻せない'],
                  ['ファイルの種類', 'ふだんの.xlsxのまま使える', 'マクロ有効ブック（.xlsm）で保存する'],
                  ['引き継ぎやすさ', 'セルを見れば式が分かる', 'コードを読める人か、説明書きが要る']
                ].map(([label, ...cells]) => <tr key={label}><th scope="row" className={rowHead}>{label}</th>{cells.map((text) => <td key={text} className={cell}>{text}</td>)}</tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>迷ったら、まず関数でできないかを尋ねましょう。元のデータを壊す心配が少なく、あとの人も直しやすいためです。</p>
          <p className={paragraph}>もう1つ大切なのは、集計そのものを生成AIにさせず、集計する式を作らせることです。式が残れば、来月も使え、計算のしかたも確かめられます。</p>

          <h2 id="sec-2" className={heading}>2. 関数やマクロをうまく作ってもらう5つのコツ</h2>
          <p className={paragraph}>期待と違う式が返ってくるときは、表の形や条件が伝わっていないことがよくあります。次の5つを伝えます。</p>
          <h3 className={subheading}>コツ1：Excelのバージョンを伝える</h3>
          <p className={paragraph}>使える関数は、Excelのバージョンで違います。たとえば、表から値を探すXLOOKUPという関数は、Microsoftのサポートページによると、Excel 2016とExcel 2019では使えません。バージョンは「ファイル」タブの「アカウント」で確かめられます。社内に古いExcelが残っているなら、いちばん古いものに合わせて頼みます。</p>
          <h3 className={subheading}>コツ2：列の記号・見出し・データの種類を伝える</h3>
          <p className={paragraph}>「売上の表」ではなく、「A列が売上日、B列が取引先、C列が金額。1行目が見出し」と書きます。シートが複数あるなら、シート名も添えます。日付が文字として入っている、セルを結合しているなど、表のくせも書きます。</p>
          <h3 className={subheading}>コツ3：架空の見本と、正しい答えを添える</h3>
          <p className={paragraph}>数行の見本と「この見本なら答えは30000」という正解を書くと、条件の取り違えに気づきやすくなります。見本は、取引先や金額を架空のものに置き換えます。</p>
          <h3 className={subheading}>コツ4：例外の扱いを決めて伝える</h3>
          <p className={paragraph}>空欄はどうするか、見つからないときに何と表示するか、月末の日を含むか。思いつかないときは「決めておくべき例外はありますか」と先に聞きます。</p>
          <h3 className={subheading}>コツ5：説明を付けてもらい、一度に1つずつ頼む</h3>
          <p className={paragraph}>「式の意味を部分ごとに説明してください」と添えると、条件が合っているかを自分の目で確かめられます。やりたいことが多いときは、まず合計、次に月別、と分けて頼みます。間違えた場所を見つけやすくなります。</p>

          <h2 id="sec-3" className={heading}>3. そのまま使える指示文の例</h2>
          <p className={paragraph}>列名や条件を、自分の表に合わせて書き換えてください。</p>
          <h3 className={subheading}>関数を頼むとき</h3>
          <figure className="my-6">
            <pre className={ac.pre}>{formulaPrompt}</pre>
            <figcaption className="mt-2 text-sm text-sumi-muted">関数を頼む指示文の例。金額と取引先は架空のものです。</figcaption>
          </figure>
          <p className={paragraph}>この頼み方なら、たとえば次のような式が考えられます。SUMIFSは、条件に合う行だけを合計する関数です。シート「集計」に入れるときは、「明細!C:C」のように、列の前にシート名が付きます。</p>
          <figure className="my-6">
            <pre className={ac.pre}>{formula}</pre>
            <figcaption className="mt-2 text-sm text-sumi-muted">シート「明細」の中に入れる場合の式の例。10月1日以上、11月1日より前という2つの条件で、10月分だけを合計します。</figcaption>
          </figure>
          <h3 className={subheading}>マクロを頼むとき</h3>
          <p className={paragraph}>マクロでは、やってほしいことに加えて、やってほしくないことを書くのが要点です。元のシートを書き換えない、ファイルを消さない、と先に伝えます。</p>
          <figure className="my-6">
            <pre className={ac.pre}>{macroPrompt}</pre>
            <figcaption className="mt-2 text-sm text-sumi-muted">マクロを頼む指示文の例。「守ってほしいこと」は、ほかの作業でもそのまま使えます。</figcaption>
          </figure>
          <p className={paragraph}>エラーが出たら、表示された文をそのまま貼り付け、「どの操作をしたときに出たか」を添えて聞き直します。取引先名などが入っていれば、伏せてから貼りましょう。</p>

          <h2 id="sec-4" className={heading}>4. できた関数の答えを確かめる</h2>
          <p className={paragraph}>エラーが出なくても、答えが正しいとは限りません。本番の表に入れる前に、答えの分かっている小さな表で試します。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="関数を試すときに入れておくデータ（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[640px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>関数を試すときに入れておくデータ</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">入れるデータ</th><th scope="col" className="p-4 text-left">確かめること</th><th scope="col" className="p-4 text-left">起きやすい間違い</th></tr></thead>
              <tbody>
                {[
                  ['期間の最初の日と最後の日', '10月1日と10月31日が、両方とも入るか', '最後の日が抜ける'],
                  ['期間のすぐ外の日', '9月30日と11月1日が、入らないか', '翌月の1日まで足してしまう'],
                  ['空欄のある行', 'エラーにならず、決めたとおりに扱われるか', '空欄を0として数える'],
                  ['書き方の違う名前', '「A社」と「A社 」（後ろに空白）をどう扱うか', '別の会社とみなして合計から漏れる'],
                  ['最後の行の下に足した1行', '足した行も計算に入るか', '範囲が途中で切れている']
                ].map(([label, ...cells]) => <tr key={label}><th scope="row" className={rowHead}>{label}</th>{cells.map((text) => <td key={text} className={cell}>{text}</td>)}</tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>結果は、電卓やフィルターで出した数字と比べます。合わないときは、Excelの「数式」タブにある「数式の検証」が役に立ちます。式を計算される順に1段階ずつ見られるので、どの条件でずれたかを探せます。</p>
          <p className={paragraph}>エラーは、IFERROR（エラーを別の表示に置き換える関数）で隠す前に、原因を直しましょう。Microsoftのサポートページも、#NAME?のエラーを隠さずに直すよう案内しています。</p>

          <div className={ac.promo}>
            <img src={promoHeroSrc} alt="" className={ac.promoHero} loading="lazy" />
            <span aria-hidden="true" className={ac.promoLabel}>ARCLE TIP!</span>
            <p className={ac.promoTitle}>生成AIを、ふだんの業務で安全に使い始めたい方へ</p>
            <p className={paragraph}>Arcleの生成AI活用支援では、社内の利用ルールづくりと、業務での使い方の研修を行っています。</p>
            <a href={service.href} className="inline-flex items-center gap-2 text-svc-ai font-bold hover:underline underline-offset-4">生成AI活用の支援内容を確認する<ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
          </div>

          <h2 id="sec-5" className={heading}>5. マクロを動かす前に確かめる</h2>
          <p className={paragraph}>Microsoftのサポートページによると、Excelでマクロを実行すると、元に戻すための履歴が消えます。Ctrl+Zでは戻せないので、ファイルをコピーしてから試しましょう。</p>
          <div className={ac.box}>
            <p className={ac.boxTitle}>マクロを動かす前の点検表</p>
            <ul className="space-y-2 text-[#30343F] leading-[2]">
              {[
                'ファイルをコピーし、コピーしたほうで試しているか',
                '各行の説明を読み、頼んでいない処理が入っていないか',
                '削除・上書き保存・メール送信の処理がないか。あるなら理由が分かるか',
                '数行の見本で動かし、結果を手計算と比べたか',
                '2回続けて動かしても、データが二重にならないか'
              ].map((item) => <li key={item} className="flex gap-3"><span aria-hidden="true" className={ac.check} />{item}</li>)}
            </ul>
          </div>
          <h3 className={subheading}>コードの中で目を止めたい言葉</h3>
          <p className={paragraph}>次の言葉がないか、コードの中を検索します。見つけたら、その行の役割を生成AIに聞き、納得できなければ動かさないでください。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="マクロの中で見つけたら確かめる言葉（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[640px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>マクロの中で見つけたら確かめる言葉</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">言葉</th><th scope="col" className="p-4 text-left">していること</th><th scope="col" className="p-4 text-left">確かめること</th></tr></thead>
              <tbody>
                {[
                  ['Kill', 'ファイルを削除する', '本当に消す必要があるか。どのファイルが対象か'],
                  ['Delete / ClearContents', '行やシートを消す / セルの中身を消す', '元のデータのシートが対象になっていないか'],
                  ['DisplayAlerts = False', '確認の画面を出さずに進める', '削除や上書きの確認まで省いていないか'],
                  ['On Error Resume Next', 'エラーが起きても次の行へ進む', '失敗に気づかないまま終わらないか'],
                  ['Save / SaveAs', 'ファイルを保存する', '元のファイルを上書きしないか']
                ].map(([label, ...cells]) => <tr key={label}><th scope="row" className={rowHead}>{label}</th>{cells.map((text) => <td key={text} className={cell}>{text}</td>)}</tr>)}
              </tbody>
            </table>
          </div>
          <h3 className={subheading}>保存の形式と、マクロが動かないとき</h3>
          <p className={paragraph}>コードは、Alt+F11キーで開くVisual Basic Editorという画面に貼り付けます。ふだんの.xlsx形式ではマクロを保存できないため、「Excelマクロ有効ブック（.xlsm）」を選んで保存します。</p>
          <p className={paragraph}>作ったファイルをメールで送ると、受け取った人のExcelでマクロが止まることがあります。Officeでは、インターネットから入手したファイルのマクロが、最初の設定でブロックされるためです。全員のパソコンで設定を緩めるのではなく、社内の決まった場所に置いて使うなど、配り方をIT担当者や委託先と相談してください。</p>

          <h2 id="sec-6" className={heading}>6. 会社で使うときに決めておくこと</h2>
          <p className={paragraph}>使う人が増える前に、次の4つを決めておきます。</p>
          <ol className="list-decimal pl-6 text-[#30343F] leading-[2] space-y-3">
            <li><strong className="text-sumi">使うツールとアカウント：</strong>OpenAIのヘルプによると、個人向けのFree・Plus・Proでは、会話をモデルの改善に使う設定が最初からオンで、自分でオフにできます。法人向けのBusinessやEnterpriseでは、最初の設定では学習に使われません。会社で使うアカウントを決め、設定を確かめておきます。</li>
            <li><strong className="text-sumi">入力しない情報：</strong>顧客名、社員の名前、実際の金額は入れず、列の見出しと架空の見本で頼む、と決めます。関数やマクロを作るだけなら、これで足ります。</li>
            <li><strong className="text-sumi">残しておく記録：</strong>使った指示文、作った日、作った人、何をする式かを、同じファイルの「説明」シートに書きます。</li>
            <li><strong className="text-sumi">マクロを使ってよい範囲：</strong>自分だけの作業は各自で、請求や給与に関わるものは別の人が確かめてから、のように線を引きます。</li>
          </ol>
          <p className={`${paragraph} mt-4`}>Microsoft 365を契約している会社なら、数式を提案できるExcelのCopilotも候補です。使える条件は契約と設定で変わるため、公式サイトで確かめてください。ChatGPTとの違いは<a href="/articles/copilot-vs-chatgpt-sme" className="text-svc-ai hover:underline underline-offset-4">Microsoft 365 CopilotとChatGPTの違いと選び方</a>で紹介しています。</p>

          <h2 id="sec-7" className={heading}>まとめ：作るのはAI、条件を決めて確かめるのは人</h2>
          <p className={paragraph}>生成AIに関数やマクロを頼むときは、バージョン、表の形、見本と正解、例外の扱いを伝え、説明を付けてもらいながら1つずつ進めます。できた関数は、月の境目や空欄を入れた小さな表で試します。マクロは元に戻せないので、コピーしたファイルで動かすのが約束です。まずは、毎月手で計算している合計を1つ選び、この記事の指示文を書き換えて試してみてください。</p>

          <section className="mt-14">
            <h2 id="faq" className={heading}>よくある質問</h2>
            <div className={ac.faq}>
              {faqs.map((faq) => <div key={faq.q}><h3 className={ac.faqQ}>{faq.q}</h3><p>{faq.a}</p></div>)}
            </div>
          </section>
          <ArticleSources service="ai" items={[
            { label: "Microsoft サポート「XLOOKUP 関数」", url: "https://support.microsoft.com/ja-jp/excel/functions/xlookup-function" },
            { label: "Microsoft サポート「#NAME? エラーの修正方法」", url: "https://support.microsoft.com/ja-jp/excel/how-to-correct-a-name-error" },
            { label: "Microsoft サポート「ネストした数式を 1 レベルずつ検証する」", url: "https://support.microsoft.com/ja-jp/excel/evaluate-a-nested-formula-one-step-at-a-time" },
            { label: "Microsoft サポート「操作を元に戻す、取り消した操作をもう一度行う、操作を繰り返す」", url: "https://support.microsoft.com/ja-jp/office/foundations-experiences/undo-redo-or-repeat-an-action" },
            { label: "Microsoft サポート「マクロの保存」", url: "https://support.microsoft.com/ja-jp/excel/save-a-macro" },
            { label: "Microsoft Learn「インターネットからのマクロは、Office で既定でブロックされます」", url: "https://learn.microsoft.com/ja-jp/microsoft-365-apps/security/internet-macros-blocked" },
            { label: "Microsoft Learn「Kill ステートメント」", url: "https://learn.microsoft.com/ja-jp/office/vba/language/reference/user-interface-help/kill-statement" },
            { label: "Microsoft Learn「Application.DisplayAlerts プロパティ (Excel)」", url: "https://learn.microsoft.com/ja-jp/office/vba/api/excel.application.displayalerts" },
            { label: "Microsoft サポート「Excel の Copilot に関してよく寄せられる質問」", url: "https://support.microsoft.com/ja-jp/excel/copilot/frequently-asked-questions-about-copilot-in-excel" },
            { label: "OpenAI ヘルプ「Data controls in ChatGPT」（英語）", url: "https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt" }
          ]}/>
          <ArticleWorks service="ai"/>
    <section className={ac.related}>
            <h2 className={ac.h2Flat.ai}>関連記事</h2>
            <div className="space-y-3">
              <a href="/articles/chatgpt-security-policy-sme" className={ac.relatedLink}>ChatGPT導入前に作るべき社内ルール</a>
              <a href="/articles/excel-report-automation-power-bi" className={ac.relatedLink}>Excel集計を自動化する｜Power BIで月次報告</a>
              <a href="/articles" className={ac.allLink}>記事一覧を見る</a>
            </div>
          </section>
          <section className={ac.svcBox.ai}>
            <h2 className={ac.svcTitle}>関連サービス</h2>
            <a href={service.href} className={ac.svcBtn}>{service.name}を詳しく見る<ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
          </section>
          <p className={ac.author}>この記事を書いた人：栗原 勇太（Arcle代表）<br /><a href="/company/message" className="text-svc-ai hover:underline underline-offset-4">代表メッセージを見る</a></p>
        </div>
      </article>
      <ContactCta />
    </div>
  );
};

export default ArticleGenaiExcelFormulas;
