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

const title = 'リニューアルのSEO注意点｜検索順位を落とさない7つの手順';
// 画面の見出しには地域名を出さない（地域名はtitleとmetaだけ）
const pageTitle = 'ホームページのリニューアルで検索順位を落とさない手順';
const description = '愛知・東海の中小企業向けに、ホームページのリニューアルで検索順位を落とさない手順を解説します。URLを変えるかの判断、新旧URLの対応表、301リダイレクト、公開前後のチェックリスト、制作会社への依頼文の例、順位が下がったときの調べ方までまとめました。';
const canonical = 'https://www.arcle.net/articles/website-renewal-keep-search-ranking';
const published = '2026-12-28';
const modified = '2026-12-28';
const faqs = [
  { q: 'リニューアルすると、検索順位は必ず下がりますか？', a: '必ず下がるわけではありません。ただし、URLが変わるリニューアルでは、Googleが新しいページを読み直す間、順位が一時的に変動することがあります。小さめのサイトでも数週間以上かかる場合があるため、繁忙期の直前の公開は避けると安心です。' },
  { q: '301リダイレクトは、いつまで残しておけばよいですか？', a: 'Googleは、できるだけ長く、少なくとも1年は残すよう案内しています。古いURLは、名刺やパンフレット、他社のサイトのリンクにも残ります。' },
  { q: 'デザインだけを変える場合も、リダイレクトは必要ですか？', a: 'すべてのページのURLが今と同じなら、リダイレクトは要りません。ただし、制作の仕組みを入れ替えると、見た目は同じページでもURLの末尾などが変わることがあります。公開前に、新旧のURLを一覧で見比べて確かめてください。' },
  { q: '前の制作会社と連絡が取れなくても、リニューアルできますか？', a: '新しいサイトを作ることはできますが、ドメインの管理画面に入れないと、公開先の切り替えやメールの引き継ぎが難しくなります。制作を始める前に、ドメインの名義と管理画面、サーバーの契約先を確かめてください。' }
];
const heading = ac.h2.web;
const paragraph = ac.p;
const subheading = ac.h3;
const link = 'text-svc-web underline underline-offset-4';
const cell = 'p-4 border-t-2 border-[#111]/20';
const rowHead = `${cell} text-left font-bold text-sumi`;
const request = `ホームページのリニューアルにあたり、次の点の対応可否と、見積もりに含まれるかどうかを教えてください。

1. 今のURLは、できるだけそのまま使えますか
2. URLが変わるページの対応表（旧URL・新URL）は、どちらが作りますか
3. 301リダイレクトは、ページごとに設定してもらえますか
4. 今の各ページのタイトルと説明文は、引き継がれますか
5. 公開前に、検索避けの設定（noindexなど）を外したことを確認し、報告してもらえますか
6. Search Consoleの所有者を、私たちの会社のアカウントにしてもらえますか
7. 公開後の転送漏れの修正は、いつまで対応してもらえますか`;

const ArticleWebsiteRenewalSeo: React.FC = () => {
  const service = services.find((item) => item.key === 'web')!;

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
      <PageHeader en="Articles" title={pageTitle} service="web" compact image={comicIllust('svc-web')} imageMode="panel" crumbs={[{ label: 'お役立ち記事', href: '/articles' }, { label: pageTitle }]} />
      <article className={ac.article}>
        <div className={ac.sheet}>
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <span className={ac.tag.web}>Web制作</span>
            <time dateTime={published} className={ac.dateJa}>公開日 {published}</time>
          </div>
          <ArticleSummary service="web">リニューアルで検索順位を落とさないためには、今のURLをできるだけ変えないことが基本です。変えるページは新旧URLの対応表を作り、1ページずつ301リダイレクトで転送します。検索から見られているページの文章は残し、公開時には検索避けの設定が外れているかを確かめます。公開後の数週間は、Search Consoleで転送漏れがないかを見守ります。</ArticleSummary>
          <p className="text-[#30343F] leading-[2] mb-8">ホームページを新しくしたら、会社名やサービス名で検索しても出てこなくなった。リニューアルでは、こうした困りごとが起こることがあります。デザインの良し悪しとは別に、引っ越しの手続きの漏れが原因になることがあります。この記事では、IT担当者がいない会社でも制作会社と一緒に進められるよう、準備から公開後の見守りまでを7つの手順にまとめます。</p>

          <ArticleToc service="web" items={[{"id":"sec-1","label":"リニューアルで検索順位が落ちる4つの原因"},{"id":"sec-2","label":"URLを変えるかどうかを最初に決める"},{"id":"sec-3","label":"検索順位を落とさない7つの手順"},{"id":"sec-4","label":"公開前後のチェックリスト"},{"id":"sec-5","label":"制作会社に確認することと役割分担"},{"id":"sec-6","label":"順位が下がったときの調べ方"},{"id":"sec-7","label":"まとめ：URLを守り、変えるなら1ページずつ転送する"},{"id":"faq","label":"よくある質問"}]}/>
          <h2 id="sec-1" className={heading}>1. リニューアルで検索順位が落ちる4つの原因</h2>
          <p className={paragraph}>検索エンジンは、ページをURL（ページごとの住所）で見分けています。リニューアルで住所や中身が変わると、これまでの評価が新しいページにうまく伝わらないことがあります。気をつけたい原因は、次の4つです。</p>
          <ul className="list-disc pl-6 text-[#30343F] leading-[2] space-y-2">
            <li>URLが変わったのに、転送を設定していない：古い住所を開いた人にも検索エンジンにも「ページがない」と伝わります。</li>
            <li>検索から見られていたページや文章を減らした：答えになっていた文章が消えると、その言葉では見つけてもらいにくくなります。</li>
            <li>検索避けの設定を外し忘れた：制作中のサイトを隠すための設定が、公開後も残っている状態です。</li>
            <li>サイト内のリンクやタイトルを引き継いでいない：新しいページにたどり着きにくく、内容も伝わりにくくなります。</li>
          </ul>

          <h2 id="sec-2" className={heading}>2. URLを変えるかどうかを最初に決める</h2>
          <p className={paragraph}>いちばん確実な対策は、URLを変えないことです。住所が同じなら、転送の作業はほとんど要りません。</p>
          <p className={paragraph}>何が変わるかによって、必要な作業は次のように違います。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="変わるものごとの必要な作業（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[640px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>変わるものごとの必要な作業</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">変わるもの</th><th scope="col" className="p-4 text-left">301リダイレクト</th><th scope="col" className="p-4 text-left">アドレス変更ツール</th><th scope="col" className="p-4 text-left">気をつける点</th></tr></thead>
              <tbody>
                {[
                  ['デザインと文章だけ', '不要', '使わない', '文章を減らしすぎない。URLが同じかを一覧で確かめる'],
                  ['サーバーだけ', '不要', '使わない', 'ホームページとメールの両方の行き先を確かめてから切り替える'],
                  ['ページのURL（同じドメインの中）', '変わるページごとに必要', '使わない', '対応表を作り、漏れをなくす'],
                  ['httpからhttpsへ', '全ページで必要', '使わない', 'httpで開いても、httpsの同じページに移るようにする'],
                  ['ドメインそのもの', '全ページで必要', '使う', '古いドメインの契約をすぐにやめない']
                ].map(([what, redirect, tool, care]) => <tr key={what}><th scope="row" className={rowHead}>{what}</th><td className={cell}>{redirect}</td><td className={cell}>{tool}</td><td className={cell}>{care}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>アドレス変更ツールは、Googleの無料ツール「Search Console（サーチコンソール）」にある、ドメインの引っ越しを知らせる機能です。同じドメインの中でページを動かすだけなら使いません。</p>
          <p className={paragraph}>また、Googleは、一度に変えるのは1つにするよう勧めています。急ぐ理由がなければ、ドメインの変更とリニューアルは時期を分けましょう。</p>

          <h2 id="sec-3" className={heading}>3. 検索順位を落とさない7つの手順</h2>
          <h3 className={subheading}>手順1：今の検索状況を控える</h3>
          <p className={paragraph}>最初に、守るべきページを知ります。Search Consoleの「検索パフォーマンス」を開くと、どんな言葉で検索され、どのページが何回クリックされたかが分かります。はじめは過去3か月分が表示されるので、必要に応じて期間を変えます。「クエリ」（検索された言葉）と「ページ」の表を、エクスポートのボタンから保存しておきます。</p>
          <p className={paragraph}>まだ使っていないなら、リニューアルを待たずに今のサイトで登録します。</p>
          <h3 className={subheading}>手順2：残すページ、まとめるページ、やめるページを分ける</h3>
          <p className={paragraph}>今あるページをすべて書き出し、3つに分けます。クリックのあるページと、問い合わせにつながっているページは残します。内容が重なるページは1つにまとめ、役目を終えたページはやめます。</p>
          <p className={paragraph}>残すページでは、文章の量よりも、読む人の疑問に答えている部分が消えていないかを見ます。たとえば、対応できる作業の一覧や料金の考え方を、写真1枚と短いキャッチコピーに置き換えると、検索の手がかりがなくなります。スマホの画面だけ文章を省くのも避けます。Googleは、スマホで見たときの内容をもとにページを評価しているためです。</p>
          <h3 className={subheading}>手順3：新旧URLの対応表を作る</h3>
          <p className={paragraph}>URLが変わるときは、古いURLと新しいURLを1行ずつ並べた表を作ります。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="新旧URLの対応表の例（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[640px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>新旧URLの対応表の例</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">古いURL</th><th scope="col" className="p-4 text-left">扱い</th><th scope="col" className="p-4 text-left">新しいURL</th><th scope="col" className="p-4 text-left">公開後の確認</th></tr></thead>
              <tbody>
                {[
                  ['/company.html', '残す', '/company', '未'],
                  ['/service/repair.html', '残す', '/service/repair', '未'],
                  ['/service/repair-price.html', 'まとめる', '/service/repair', '未'],
                  ['/pdf/catalog.pdf', '残す', '/files/catalog.pdf', '未'],
                  ['/campaign2019.html', 'やめる', 'なし（近い内容のページがないため）', '未']
                ].map(([from, how, to, done]) => <tr key={from}><th scope="row" className={rowHead}>{from}</th><td className={cell}>{how}</td><td className={cell}>{to}</td><td className={cell}>{done}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>古いURLは、今のサイトのメニュー、サイトマップ（ページの一覧を検索エンジンに伝えるファイル）、手順1で保存したSearch Consoleの表から集めます。見落としやすいのは、PDF、画像、メニューに載っていない古いお知らせです。</p>
          <h3 className={subheading}>手順4：301リダイレクトを1ページずつ設定する</h3>
          <p className={paragraph}>リダイレクトは、古いURLを開いた人を新しいURLへ自動で送る設定です。引っ越しでは、「ずっと移転した」と伝える301を使います。302は一時的な移動を伝えるもので、古いURLを検索結果に残す合図になるため、リニューアルには向きません。Googleは、301などの恒久的な転送で、リンクによるページの評価（PageRank）が失われることはないと説明しています。</p>
          <p className={paragraph}>設定は制作会社に任せ、頼む側は次の3点を確かめます。</p>
          <ul className="list-disc pl-6 text-[#30343F] leading-[2] space-y-2">
            <li>中身の合うページへ送る：すべてをトップページにまとめて送るのは、Googleが避けるよう案内しているやり方です。</li>
            <li>1回で最終の行き先へ送る：転送が何度も続くと、表示が遅くなります。以前のリニューアルの転送が残っていれば、行き先を新しいURLに直します。</li>
            <li>少なくとも1年は残す：Googleは、できるだけ長く残すよう勧めています。</li>
          </ul>
          <h3 className={subheading}>手順5：公開前に、検索避けとページの情報を点検する</h3>
          <p className={paragraph}>制作中のサイトには、検索結果に出さないための「noindex（ノーインデックス）」という設定を入れることがあります。残ったまま公開すると、ページが検索結果から外れます。WordPressなら、管理画面の「設定」の「表示設定」にある、検索エンジンでの表示の項目にチェックが残っていないかを見ます。</p>
          <p className={paragraph}>あわせて、各ページのタイトルと説明文が入っているか、サイト内のリンクが新しいURLを指しているかを確かめます。</p>
          <h3 className={subheading}>手順6：公開した日に、転送とサイトマップを確かめる</h3>
          <p className={paragraph}>公開は、できればアクセスの少ない時期を選び、制作会社がすぐ直せる平日の日中に行います。公開したら、対応表の古いURLを実際に開き、正しいページに移るかを確かめて「済」にします。</p>
          <p className={paragraph}>続けて、Search Consoleで新しいサイトマップを送信します。大事なページは「URL検査」で調べ、インデックス登録（検索結果に出すための登録）をリクエストできます。</p>
          <h3 className={subheading}>手順7：数週間は、順位より転送漏れを見る</h3>
          <p className={paragraph}>Googleの説明では、小〜中規模のサイトでも、新しいURLが検索結果に出そろうまで数週間以上かかり、その間は順位が動くことがあります。週に1回、Search Consoleの「ページ」のレポートで「見つかりませんでした（404）」が増えていないかを見ます。移したはずのページが出ていたら、対応表に足して転送を設定します。</p>

          <h2 id="sec-4" className={heading}>4. 公開前後のチェックリスト</h2>
          <p className={paragraph}>制作会社との最終確認で、そのまま使えます。</p>
          <div className={ac.box}>
            <p className={ac.boxTitle}>公開する前</p>
            <ul className="space-y-2 text-[#30343F] leading-[2]">
              {[
                'Search Consoleの検索された言葉とページの表を保存した',
                '新旧URLの対応表に、PDFや古いお知らせも入っている',
                'クリックの多いページの文章が、新しいサイトにも残っている',
                '各ページにタイトルと説明文が入っている',
                '電話番号、住所、営業時間、フォームの送り先が正しい'
              ].map((item) => <li key={item} className="flex gap-3"><span aria-hidden="true" className={ac.check} />{item}</li>)}
            </ul>
          </div>
          <div className={ac.box}>
            <p className={ac.boxTitle}>公開した日と、そのあと</p>
            <ul className="space-y-2 text-[#30343F] leading-[2]">
              {[
                '検索避けの設定（noindexなど）が外れている',
                '古いURLを開くと、対応する新しいページに移る',
                'スマホで開き、電話のボタンとフォームの送信を試した',
                '会社のメールを送受信できる',
                '新しいサイトマップをSearch Consoleで送信した',
                '週に1回、404のページが増えていないかを見る日を決めた'
              ].map((item) => <li key={item} className="flex gap-3"><span aria-hidden="true" className={ac.check} />{item}</li>)}
            </ul>
          </div>

          <h2 id="sec-5" className={heading}>5. 制作会社に確認することと役割分担</h2>
          <p className={paragraph}>「SEO対策込み」と書かれた見積もりでも、転送の設定や対応表の作成が入っているとは限りません。契約の前に、次の文面をそのまま送って確かめてください。</p>
          <figure className="my-6">
            <pre className={ac.pre}>{request}</pre>
            <figcaption className="mt-2 text-sm text-sumi-muted">制作会社への確認の文例。回答はメールで残してもらいます。</figcaption>
          </figure>
          <p className={paragraph}>IT担当者がいない会社では、技術の作業を制作会社に任せ、会社にしか分からない判断を自社で受け持つと進めやすくなります。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="自社と制作会社の役割分担（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[600px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>役割分担の例</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">作業</th><th scope="col" className="p-4 text-left">自社</th><th scope="col" className="p-4 text-left">制作会社</th></tr></thead>
              <tbody>
                {[
                  ['ページの仕分け', '残す・まとめる・やめるを決める', 'ページの一覧を出す'],
                  ['URLの対応表', '行き先の内容が合っているかを見る', '表を作り、転送を設定する'],
                  ['公開後の見守り', '問い合わせの数の変化を記録する', '404を調べて直す']
                ].map(([work, own, maker]) => <tr key={work}><th scope="row" className={rowHead}>{work}</th><td className={cell}>{own}</td><td className={cell}>{maker}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>制作会社を替えるときは、前の会社との契約を先に解約しないでください。サーバーやドメインが一緒に止まると、転送もメールも使えなくなるおそれがあります。ドメインが誰の名義かは、<a href="/articles/domain-ownership-check" className={link}>自社ドメインの名義と更新先を確かめる方法</a>の手順で、確かめておきます。</p>
          <p className={paragraph}>ドメインを変えるなら、古いドメインの契約も続けます。Googleは、転送を少なくとも180日間保ち、古いドメインの料金は少なくとも1年間払い続けるよう勧めています。</p>
          <div className={ac.promo}>
            <img src={promoHeroSrc} alt="" className={ac.promoHero} loading="lazy" />
            <span aria-hidden="true" className={ac.promoLabel}>ARCLE TIP!</span>
            <p className={ac.promoTitle}>ドメインやメールの引き継ぎごと相談したい方へ</p>
            <p className={paragraph}>Arcleの月額制ホームページ制作では、今のドメインやメールアドレスは基本的にそのまま引き継げます。サーバーとドメインの契約の状況を確かめたうえで、切り替えの手順を進めます。Search Consoleなどのアクセス解析の設定も、月額に含まれます。</p>
            <a href={service.href} className="inline-flex items-center gap-2 text-svc-web font-bold hover:underline underline-offset-4">Web制作の対応内容を確認する<ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
          </div>

          <h2 id="sec-6" className={heading}>6. 順位が下がったときの調べ方</h2>
          <p className={paragraph}>公開後にアクセスが減っても、すぐにデザインや文章を作り直さないでください。次の表の上から順に確かめます。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="症状ごとの確認先（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[640px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>症状ごとの確認先</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">症状</th><th scope="col" className="p-4 text-left">考えられる原因</th><th scope="col" className="p-4 text-left">やること</th></tr></thead>
              <tbody>
                {[
                  ['会社名で検索しても出てこない', '検索避けの設定が残っている', 'URL検査でトップページを調べ、noindexと出たら外してもらう'],
                  ['検索結果から開くと「ページがない」と出る', '転送の漏れ', '古いURLを対応表に足し、301で転送する'],
                  ['特定のページだけアクセスが減った', '文章を減らした、別のページにまとめた', '保存しておいた検索の言葉と見比べ、消えた説明を戻す'],
                  ['全体に少し下がり、日によって動く', '引っ越しに伴う一時的な変動', '転送と検索避けに問題がなければ、数週間は様子を見る']
                ].map(([symptom, cause, action]) => <tr key={symptom}><th scope="row" className={rowHead}>{symptom}</th><td className={cell}>{cause}</td><td className={cell}>{action}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>数週間たっても戻らず、転送にも設定にも問題がないなら、お客様からよく聞かれることにページが答えているかを見直します。</p>

          <h2 id="sec-7" className={heading}>まとめ：URLを守り、変えるなら1ページずつ転送する</h2>
          <p className={paragraph}>リニューアルで検索順位を落とさないための要点は、今のURLをできるだけ残し、変えるページは対応表を作って301で転送することです。検索から見られている文章を残し、公開時に検索避けを外したことも確かめます。まずは、今の検索状況を保存し、制作会社に「URLは変わりますか」と聞くところから始めてください。</p>

          <section className="mt-14">
            <h2 id="faq" className={heading}>よくある質問</h2>
            <div className={ac.faq}>
              {faqs.map((faq) => <div key={faq.q}><h3 className={ac.faqQ}>{faq.q}</h3><p>{faq.a}</p></div>)}
            </div>
          </section>
          <ArticleSources service="web" items={[
            { label: "Google 検索セントラル：URLの変更を伴うサイト移転", url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=ja" },
            { label: "Google 検索セントラル：リダイレクトとGoogle検索", url: "https://developers.google.com/search/docs/crawling-indexing/301-redirects?hl=ja" },
            { label: "Google 検索セントラル：noindexを使用して検索インデックス登録をブロックする", url: "https://developers.google.com/search/docs/crawling-indexing/block-indexing?hl=ja" },
            { label: "Google 検索セントラル：モバイルファースト インデックス登録", url: "https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing?hl=ja" },
            { label: "Search Console ヘルプ「アドレス変更ツール」", url: "https://support.google.com/webmasters/answer/9370220?hl=ja" },
            { label: "Search Console ヘルプ「検索パフォーマンス レポート（検索結果）」", url: "https://support.google.com/webmasters/answer/7576553?hl=ja" },
            { label: "Search Console ヘルプ「ページ インデックス登録レポート」", url: "https://support.google.com/webmasters/answer/7440203?hl=ja" },
            { label: "Search Console ヘルプ「URL 検査ツール」", url: "https://support.google.com/webmasters/answer/9012289?hl=ja" },
            { label: "Search Console ヘルプ「サイトマップ レポートを使用してサイトマップを管理する」", url: "https://support.google.com/webmasters/answer/7451001?hl=ja" },
            { label: "WordPress.org：Settings Reading screen（表示設定の説明・英語）", url: "https://wordpress.org/documentation/article/settings-reading-screen/" }
          ]}/>
          <ArticleWorks service="web"/>
          <section className={ac.related}>
            <h2 className={ac.h2Flat.web}>関連記事</h2>
            <div className="space-y-3">
              <a href="/articles/domain-ownership-check" className={ac.relatedLink}>自社ドメインの名義と更新先を確かめる方法</a>
              <a href="/articles/website-company-guide-aichi-tokai" className={ac.relatedLink}>中小企業向け ホームページ制作会社の選び方</a>
              <a href="/articles" className={ac.allLink}>記事一覧を見る</a>
            </div>
          </section>
          <section className={ac.svcBox.web}>
            <h2 className={ac.svcTitle}>関連サービス</h2>
            <a href={service.href} className={ac.svcBtn}>{service.name}を詳しく見る<ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
          </section>
          <p className={ac.author}>この記事を書いた人：栗原 勇太（Arcle代表）<br /><a href="/company/message" className="text-svc-web hover:underline underline-offset-4">代表メッセージを見る</a></p>
        </div>
      </article>
      <ContactCta />
    </div>
  );
};

export default ArticleWebsiteRenewalSeo;
