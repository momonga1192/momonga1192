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

const title = '不良率を見える化する5つの手順｜Excelの記録表とグラフの作り方';
// 画面の見出しには地域名を出さない（地域名はtitleとmetaだけ）
const pageTitle = '製造現場の不良率を見える化する5つの手順';
const description = '愛知・東海の中小製造業向けに、不良率の見える化を5つの手順で解説します。不良の数え方の決め方、Excelの記録表の列、製品別・月別の不良率を出す式、推移グラフとパレート図の使い分け、毎月の見直しの進め方、Power BIに移す目安をまとめました。';
const canonical = 'https://www.arcle.net/articles/manufacturing-defect-visualization';
const published = '2026-12-31';
const modified = '2026-12-31';
const faqs = [
  { q: '不良率は何％以下なら問題ないですか？', a: '製品や工程、取引先との取り決めによって変わるため、一律の目安はありません。まず自社の数字を同じ数え方で3か月ほどためて、ふだんの幅をつかみます。そのうえで、取引先の要求と損失の金額を見て目標を決めてください。' },
  { q: '全数検査をしていない場合も、不良率を出せますか？', a: '出せます。検査した数を分母にします。ただし、抜き取った分の不良率なので、作った製品全体の不良率とは一致しないことがあります。表やグラフに「抜き取り検査」と書き、全数検査の数字と混ぜないようにしてください。' },
  { q: '過去の紙の日報も、すべて入力したほうがよいですか？', a: 'すべて入力する必要はありません。昔の日報は数え方や不良の呼び名が今と違うことがあり、並べても比べられない場合があります。これからの分を新しい記録表に入れ、過去の分は比べたい製品の直近数か月だけにとどめるのが現実的です。' },
  { q: '記録を始めたら不良率が上がりました。失敗でしょうか？', a: '失敗とは限りません。それまで記録していなかった手直しなどが、数字に表れた可能性があります。始めてからの数か月は良し悪しを決めず、記録の漏れが減ったかどうかを確かめる期間と考えてください。' }
];
const heading = ac.h2.data;
const paragraph = ac.p;
const subheading = ac.h3;
const cell = 'p-4 border-t-2 border-[#111]/20';
const rowHead = `${cell} text-left font-bold text-sumi`;

const ArticleDefectVisualization: React.FC = () => {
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
          <ArticleSummary service="data">不良率の見える化は、数え方を決める、記録表を作る、集計する、グラフにする、毎月見直す、の5つの手順で進めます。Excelの記録表は「不良の記録」と「検査数の記録」の2枚に分けると、不良率を正しく計算できます。グラフは、変化を見る推移グラフと、優先順位を決めるパレート図の2つで足ります。まず1つの製品か工程で始めます。</ArticleSummary>
          <p className="text-[#30343F] leading-[2] mb-8">不良の数は日報に書いてあるのに、「どの製品の、どの不良が増えているのか」と聞かれるとすぐに答えられない。製造現場では起こりやすい悩みです。この記事では、IT担当者や品質管理の専任者がいない会社でも始められるように、不良率をExcelで見える化する手順を説明します。</p>

          <ArticleToc service="data" items={[{"id":"sec-1","label":"不良率の見える化は、合計ではなく内訳を見るために行う"},{"id":"sec-2","label":"手順1：不良の数え方を決める"},{"id":"sec-3","label":"手順2：Excelの記録表を2枚に分けて作る"},{"id":"sec-4","label":"手順3：製品別・月別の不良率を集計する"},{"id":"sec-5","label":"手順4：推移グラフとパレート図で見る"},{"id":"sec-6","label":"手順5：毎月見る場を決め、対策の前後を比べる"},{"id":"sec-7","label":"Excelのまま続けるか、Power BIに移すかの目安"},{"id":"sec-8","label":"まとめ：数え方をそろえ、1つの製品から始める"},{"id":"faq","label":"よくある質問"}]}/>

          <h2 id="sec-1" className={heading}>不良率の見える化は、合計ではなく内訳を見るために行う</h2>
          <p className={paragraph}>不良率は、検査した数のうち不良だった数の割合です。「不良数 ÷ 検査数 × 100」で計算します。たとえば1,000個を検査して12個が不良なら、不良率は1.2％です。</p>
          <p className={paragraph}>ただし、会社全体の不良率を1つ出しただけでは、次に何をすればよいか決まりません。次の表は、説明のために作った仮の数字です。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="製品別に分けた不良率の例（仮の数字）（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[520px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>製品別に分けた不良率の例（仮の数字）</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">製品</th><th scope="col" className="p-4 text-left">検査数</th><th scope="col" className="p-4 text-left">不良数</th><th scope="col" className="p-4 text-left">不良率</th></tr></thead>
              <tbody>
                {[
                  ['製品A', '8,000個', '80個', '1.0％'],
                  ['製品B', '2,000個', '60個', '3.0％'],
                  ['合計', '10,000個', '140個', '1.4％']
                ].map(([label, a, b, c]) => <tr key={label}><th scope="row" className={rowHead}>{label}</th><td className={cell}>{a}</td><td className={cell}>{b}</td><td className={cell}>{c}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>合計の1.4％だけを見ていると、製品Bの不良率が製品Aの3倍あることに気づけません。製品Aの生産が増えた月は、製品Bが悪化していても合計の不良率が下がることさえあります。</p>
          <p className={paragraph}>そのため、データを製品、工程、機械、時間帯などの条件で分けて比べます。これを「層別（そうべつ）」と呼びます。見える化の目的は、きれいなグラフを作ることではなく、分けて比べて、次に調べる場所を決めることです。</p>

          <h2 id="sec-2" className={heading}>手順1：不良の数え方を決める</h2>
          <p className={paragraph}>最初に決めるのは、Excelの形ではなく数え方です。人によって数え方が違うと、不良率が変わっても、現場が変わったのか数え方が変わったのかを区別できません。次の5つを決めて、紙1枚にまとめておきましょう。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="先に決めておく不良の数え方（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[640px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>先に決めておく不良の数え方</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">決めること</th><th scope="col" className="p-4 text-left">決め方の例</th><th scope="col" className="p-4 text-left">決めないと起こること</th></tr></thead>
              <tbody>
                {[
                  ['どこで数えるか', '最終検査で見つけた分を数える。途中の工程は別に数える', '同じ品物を2回数えてしまう'],
                  ['分母を何にするか', '検査した数にする', '生産数で割る人と検査数で割る人が出る'],
                  ['手直し品の扱い', '直して合格にした品も不良に数え、処置の欄で分ける', '手直しの手間が数字に表れない'],
                  ['1個に不良が2つあるとき', '1個と数え、主な不良を1つだけ選ぶ', '不良数が実際の個数より多くなる'],
                  ['不良の種類の名前', '5〜8種類に決め、当てはまらないものは「その他」', '「キズ」「傷」「スリ傷」が別々に集計される']
                ].map(([label, a, b]) => <tr key={label}><th scope="row" className={rowHead}>{label}</th><td className={cell}>{a}</td><td className={cell}>{b}</td></tr>)}
              </tbody>
            </table>
          </div>
          <h3 className={subheading}>迷いやすい品は、現物か写真で基準を残す</h3>
          <p className={paragraph}>どこからを不良とするかは、言葉だけではそろいません。合格ぎりぎりの品と不良の品を並べた写真を検査の場所に置くと、判断のずれを減らせます。検査する人が複数いるなら、同じ10個を別々に判定してもらい、結果が合うかを試してください。合わないときは、集計より先に基準を直します。</p>

          <h2 id="sec-3" className={heading}>手順2：Excelの記録表を2枚に分けて作る</h2>
          <p className={paragraph}>不良率の計算でつまずきやすいのが、分母になる検査数の置き場所です。不良の記録だけでは不良率を計算できません。かといって、不良の記録の各行に検査数を書くと、同じ日に2種類の不良が出たとき、検査数を2回足してしまいます。そこで、記録表を2枚に分けます。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="2枚の記録表に入れる列（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[640px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>2枚の記録表に入れる列</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">表</th><th scope="col" className="p-4 text-left">1行の単位</th><th scope="col" className="p-4 text-left">列</th></tr></thead>
              <tbody>
                {[
                  ['検査表', '1日・1製品・1工程で1行', '日付、製品、工程、検査数'],
                  ['不良表', '不良の種類ごとに1行', '日付、製品、工程、機械、不良の種類、数量、処置（廃棄・手直し）、メモ']
                ].map(([label, a, b]) => <tr key={label}><th scope="row" className={rowHead}>{label}</th><td className={cell}>{a}</td><td className={cell}>{b}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>検査表は、不良が0個だった日も必ず入力します。不良が出た日だけを記録すると、分母が小さくなり、不良率が実際より高く出るためです。</p>
          <h3 className={subheading}>集計できる形を守る</h3>
          <p className={paragraph}>Microsoftのサポートページでは、集計機能のピボットテーブルに使うデータについて、見出しは1行にする、結合したセルを避ける、空の行や列を作らない、1つの列に違う種類のデータを混ぜない、といった条件を挙げています。月ごとにシートを分けず、1枚の表の下へ行を足していくと、あとの集計が楽になります。</p>
          <p className={paragraph}>表を作ったら、範囲を選んで「挿入」タブの「テーブル」で、Excelのテーブルにします。「テーブル デザイン」タブで、名前を「検査表」「不良表」に変えておきます。行を足しても、集計の範囲を直さずに済みます。</p>
          <h3 className={subheading}>製品名と不良の種類は、選んで入力する</h3>
          <p className={paragraph}>製品、工程、機械、不良の種類、処置の列は、手で打たずに選ぶ形にします。セルを選び、「データ」タブの「データの入力規則」を開き、「入力値の種類」で「リスト」を選んで、「元の値」に候補をカンマ区切りで入れます。</p>
          <h3 className={subheading}>現場でパソコンを使えないなら、紙と併用する</h3>
          <p className={paragraph}>手袋や油で画面を触りにくい現場では、無理に現場で入力しなくて構いません。不良の種類を印刷した紙に「正」の字で数を書き、1日の終わりに1人がExcelへ入力します。紙の項目の並びをExcelの列とそろえておくと、写し間違いを減らせます。</p>

          <h2 id="sec-4" className={heading}>手順3：製品別・月別の不良率を集計する</h2>
          <p className={paragraph}>次に、2枚の表から数字を集めます。集計用のシートを1枚作り、A列に製品名、1行目に各月の1日の日付（2026/12/1など）を入れます。B2のセルに入れる不良数の式は、次のとおりです。</p>
          <p className="my-5 p-4 border-2 border-[#111] bg-white text-sm text-[#30343F] leading-[1.9] break-all font-mono">{'=SUMIFS(不良表[数量],不良表[製品],$A2,不良表[日付],">="&B$1,不良表[日付],"<"&EDATE(B$1,1))'}</p>
          <p className={paragraph}>SUMIFSは、条件に合う行だけを足す関数です。この式は「製品がA2と同じで、日付がその月に入る行の数量」を足しています。検査数は、別の表に次の式で出します。</p>
          <p className="my-5 p-4 border-2 border-[#111] bg-white text-sm text-[#30343F] leading-[1.9] break-all font-mono">{'=SUMIFS(検査表[検査数],検査表[製品],$A2,検査表[日付],">="&B$1,検査表[日付],"<"&EDATE(B$1,1))'}</p>
          <p className={paragraph}>不良率は「不良数 ÷ 検査数」です。その月に作らなかった製品は検査数が0になり、割り算でエラーが出ます。IF関数で、検査数が0のときは空欄にしておきましょう。工程別に見たいときは、「製品」を「工程」に置き換えます。</p>
          <h3 className={subheading}>不良率を平均しない</h3>
          <p className={paragraph}>合計の不良率は、製品ごとの不良率を平均して出してはいけません。先ほどの例で1.0％と3.0％を平均すると2.0％ですが、正しくは140個 ÷ 10,000個で1.4％です。月や製品をまとめるときは、不良数と検査数をそれぞれ足してから割ります。</p>
          <h3 className={subheading}>数が少ない製品は、個数も並べる</h3>
          <p className={paragraph}>20個しか作らない製品では、1個の不良で不良率が5％になります。翌月に0％になっても、改善したとは言い切れません。不良率の横に検査数と不良数を必ず並べ、数が少ない製品は3か月分をまとめて見ると、振り回されにくくなります。</p>

          <h2 id="sec-5" className={heading}>手順4：推移グラフとパレート図で見る</h2>
          <p className={paragraph}>グラフは2つで足ります。いつ変わったかを見る推移グラフと、どれから手を付けるかを決めるパレート図です。</p>
          <h3 className={subheading}>推移グラフ：いつから変わったかを見る</h3>
          <p className={paragraph}>横軸を月か週、縦軸を不良率にした折れ線グラフを、製品か工程ごとに作ります。縦軸の範囲は毎回同じにします。自動のままだと、小さな変化が大きく見えることがあるためです。機械の修理、材料の変更、担当者の交代などがあった日は、グラフの近くに書き込みます。数字の動きと出来事を並べると、調べる場所を絞れます。</p>
          <h3 className={subheading}>パレート図：どの不良から手を付けるかを見る</h3>
          <p className={paragraph}>パレート図は、項目を値の大きい順に並べた棒グラフと、累積の割合を示す折れ線を組み合わせたグラフです。Excel 2016以降やMicrosoft 365のExcelでは、不良の種類と数量の列を選び、「挿入」タブの統計グラフにある「ヒストグラム」の中から「パレート図」を選びます。並べ替えと累積の線は自動で付きます。</p>
          <p className={paragraph}>ここで注意したいのは、個数の順位と損失の順位が同じとは限らないことです。先ほどの140個の内訳を、仮の数字で示します。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="不良の種類別の個数と損失額の例（仮の数字）（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[680px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>不良の種類別の個数と損失額の例（仮の数字）</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">不良の種類</th><th scope="col" className="p-4 text-left">個数</th><th scope="col" className="p-4 text-left">累積の割合</th><th scope="col" className="p-4 text-left">1個あたりの損失</th><th scope="col" className="p-4 text-left">損失額</th></tr></thead>
              <tbody>
                {[
                  ['キズ', '56個', '40％', '100円（手直し）', '5,600円'],
                  ['寸法外れ', '42個', '70％', '800円（廃棄）', '33,600円'],
                  ['バリ残り', '21個', '85％', '50円（手直し）', '1,050円'],
                  ['変形', '14個', '95％', '800円（廃棄）', '11,200円'],
                  ['その他', '7個', '100％', '300円（平均）', '2,100円']
                ].map(([label, a, b, c, d]) => <tr key={label}><th scope="row" className={rowHead}>{label}</th><td className={cell}>{a}</td><td className={cell}>{b}</td><td className={cell}>{c}</td><td className={cell}>{d}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>個数ではキズが1位ですが、損失額では寸法外れが1位で、キズの6倍です。個数だけで決めると、損失の大きい不良が後回しになります。1個あたりの損失は、廃棄なら材料費とそこまでの加工費、手直しならかかった時間の人件費で、おおまかに出せば十分です。</p>
          <p className={paragraph}>お客様の安全や使用に関わる不良は、個数や金額が小さくても別に扱います。順位にかかわらず、1個でも出たらその日に確認する決まりにしておきましょう。</p>

          <h2 id="sec-6" className={heading}>手順5：毎月見る場を決め、対策の前後を比べる</h2>
          <p className={paragraph}>グラフを作っても、見る日と見る人が決まっていなければ使われなくなります。月に1回、30分ほどの場を決め、次の順で確かめます。</p>
          <ol className="list-decimal pl-6 text-[#30343F] leading-[2] space-y-3">
            <li><strong className="text-sumi">推移を見る：</strong>不良率が先月までと大きく違う製品や工程がないかを確かめます。</li>
            <li><strong className="text-sumi">内訳を見る：</strong>変わった製品について、パレート図で増えた不良の種類を探します。</li>
            <li><strong className="text-sumi">条件で分ける：</strong>その不良を機械、曜日、材料の入荷日などで分け、偏りがあるかを見ます。</li>
            <li><strong className="text-sumi">現場で確かめる：</strong>偏りのあった場所で、現物と作業を見ます。数字だけで原因を決めつけないようにします。</li>
            <li><strong className="text-sumi">対策を1つ決める：</strong>担当者、始める日、効果を確かめる日を書き残します。</li>
          </ol>
          <p className={`${paragraph} mt-4`}>対策は一度に1つにします。同時に2つ変えると、どちらが効いたのか分かりません。効果は、対策の前後で同じ長さの期間をとり、同じ数え方の不良率で比べます。</p>
          <h3 className={subheading}>個人の成績表にしない</h3>
          <p className={paragraph}>担当者別の不良率を貼り出すと、記録に残さない不良が増えるおそれがあります。難しい品を任されている人ほど、数字が悪く出ることもあります。まず機械、工程、材料で分け、正直に記録した人が損をしない使い方を最初に伝えてください。</p>
          <h3 className={subheading}>始める前のチェックリスト</h3>
          <ul className="list-disc pl-6 text-[#30343F] leading-[2] space-y-2">
            <li>対象を1つの製品か工程に絞った</li>
            <li>数え方の5項目を紙1枚にまとめた</li>
            <li>検査表と不良表の2枚を作り、選んで入力できるようにした</li>
            <li>不良が0個の日も検査数を入力することを伝えた</li>
            <li>入力する人と、休んだときに代わる人を決めた</li>
            <li>毎月見る日と参加する人を決めた</li>
          </ul>

          <h2 id="sec-7" className={heading}>Excelのまま続けるか、Power BIに移すかの目安</h2>
          <p className={paragraph}>1つか2つの製品を月に1回見るだけなら、Excelで十分です。続けるうちに集計の手間が増えてきたら、Power BIなどのBIツール（データを集めてグラフにし、自動で更新する道具）を検討します。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="ExcelとPower BIの選び方（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[640px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>ExcelとPower BIの選び方</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">観点</th><th scope="col" className="p-4 text-left">Excelのままでよい</th><th scope="col" className="p-4 text-left">Power BIを検討する</th></tr></thead>
              <tbody>
                {[
                  ['見る頻度', '月に1回', '毎日または毎週見たい'],
                  ['分け方', '製品別か工程別のどちらか', '製品、工程、機械を切り替えながら見たい'],
                  ['データの場所', '記録表の1ファイル', '生産管理システムなど、複数の場所にある'],
                  ['集計の手間', '短い時間で終わる', '毎月の貼り付けやグラフの直しが負担になっている'],
                  ['見る人', '会議の参加者に印刷して配れば足りる', '複数の拠点や部署で同じ画面を見たい']
                ].map(([label, a, b]) => <tr key={label}><th scope="row" className={rowHead}>{label}</th><td className={cell}>{a}</td><td className={cell}>{b}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>Power BIのレポートを作るPower BI Desktopは、Microsoftの説明では無料のWindowsアプリで、Excelのファイルを読み込めます。ただし、作ったレポートをクラウド上で他の人と共有するときは、原則として作る人と見る人の両方に、Proなどの有料ライセンスが必要です。まず1人で無料の範囲を試し、役に立つと分かってから共有を考えると無駄がありません。</p>
          <p className={paragraph}>どちらを選んでも、手順1〜3で整えた数え方と記録表はそのまま使えます。</p>
          <div className={ac.promo}>
            <img src={promoHeroSrc} alt="" className={ac.promoHero} loading="lazy" />
            <span aria-hidden="true" className={ac.promoLabel}>ARCLE TIP!</span>
            <p className={ac.promoTitle}>毎月の手集計をなくしたい方へ</p>
            <p className={paragraph}>Arcleのデータ活用支援では、Excelや既存システムのデータから自動で更新されるダッシュボードを、まず1つのテーマ（売上など）で作るところから支援しています。初回のご相談とお見積もりは無料です。</p>
            <a href={service.href} className="inline-flex items-center gap-2 text-svc-data font-bold hover:underline underline-offset-4">データ活用支援の内容を確認する<ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
          </div>

          <h2 id="sec-8" className={heading}>まとめ：数え方をそろえ、1つの製品から始める</h2>
          <p className={paragraph}>不良率の見える化は、数え方を決め、不良と検査数を2枚の表に記録し、製品別・月別に集計し、推移グラフとパレート図で見て、毎月1つずつ対策を試す、という流れで進めます。合計の不良率だけで判断せず、分けて比べること、個数と損失額の両方を見ることが大切です。まずは気になっている製品を1つ選び、数え方の5項目を書き出すところから始めてみてください。</p>

          <section className="mt-14">
            <h2 id="faq" className={heading}>よくある質問</h2>
            <div className={ac.faq}>
              {faqs.map((faq) => <div key={faq.q}><h3 className={ac.faqQ}>{faq.q}</h3><p>{faq.a}</p></div>)}
            </div>
          </section>
          <ArticleSources service="data" items={[
            { label: 'Microsoft サポート「パレート図を作成する」', url: 'https://support.microsoft.com/ja-JP/excel/create-a-pareto-chart' },
            { label: '総務省統計局 なるほど統計学園「パレート図」', url: 'https://www.stat.go.jp/naruhodo/9_graph/jyokyu/pareto.html' },
            { label: 'Microsoft サポート「ピボットテーブルを作成してワークシート データを分析する」', url: 'https://support.microsoft.com/ja-jp/office/a9a84538-bfe9-40a9-a8e9-f99134456576' },
            { label: 'Microsoft サポート「データの入力規則をセルに適用する」', url: 'https://support.microsoft.com/ja-jp/office/29fecbcc-d1b9-42c1-9d76-eff3ce5f7249' },
            { label: 'Microsoft サポート「SUMIFS 関数」', url: 'https://support.microsoft.com/ja-jp/office/c9e748f5-7ea7-455d-9406-611cebce642b' },
            { label: 'Microsoft Learn「Power BI Desktop を始めよう」', url: 'https://learn.microsoft.com/ja-jp/power-bi/fundamentals/desktop-getting-started' },
            { label: 'Microsoft Learn「Power BI サービスのライセンスの種類別機能」', url: 'https://learn.microsoft.com/ja-jp/power-bi/fundamentals/service-features-license-type' }
          ]}/>
          <ArticleWorks service="data"/>
          <section className={ac.related}>
            <h2 className={ac.h2Flat.data}>関連記事</h2>
            <div className="space-y-3">
              <a href="/articles/sales-data-visualization-first-steps" className={ac.relatedLink}>売上データの見える化を始める手順</a>
              <a href="/articles/kintone-vs-excel" className={ac.relatedLink}>kintoneとExcelの使い分け（移行の判断のしかた）</a>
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

export default ArticleDefectVisualization;
