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

const title = 'ドメインの名義を確認する方法｜自社のものか確かめる5つの手順';
// 画面の見出しには地域名を出さない（地域名はtitleとmetaだけ）
const pageTitle = '自社ドメインの名義と更新先を確かめる方法';
const description = '愛知・東海の中小企業向けに、ホームページやメールで使っているドメインが自社の名義かを確かめる方法を解説します。WHOISの見方、登録会社と管理画面の確かめ方、確認表、制作会社の名義だったときの直し方、移管の注意、期限切れの扱いまでまとめました。';
const canonical = 'https://www.arcle.net/articles/domain-ownership-check';
const published = '2026-12-21';
const modified = '2026-12-21';
const faqs = [
  { q: 'WHOISで登録者名が自社になっていれば、もう安心ですか？', a: 'それだけでは足りません。管理画面に入れるのが制作会社だけなら、更新や移管は制作会社の協力なしには進められません。管理画面に自社でログインできるか、更新の案内と請求がどこに届くかも確かめてください。' },
  { q: '.co.jpのドメインを制作会社の名義で取ることはありますか？', a: 'JPRSの案内では、.co.jpは日本国内で登記している会社が、1社につき1つだけ登録できるドメインです。そのため、組織名は自社になっていることがほとんどです。ただし、登録会社のアカウントや登録担当者が制作会社になっていることはあるため、管理画面と請求の確認は同じように必要です。' },
  { q: '名義を自社に変えると、ホームページやメールは止まりますか？', a: 'DNSの設定が同じなら、名義や登録会社を変えるだけで止まることはふつうありません。止まりやすいのは、移す途中でネームサーバーやDNSの設定が変わったときです。手続きの前に今の設定を書き出し、移したあとに見比べてください。' },
  { q: '制作会社が名義の変更に応じてくれないときは、どうすればよいですか？', a: '契約書でドメインの扱いと契約終了時の取り決めを確かめ、してほしいことを書面で依頼します。それでも進まないときは、登録会社に手続きを問い合わせるか、弁護士などの専門家に相談してください。期限が近ければ、先に更新を済ませてもらいます。' }
];
const heading = ac.h2.web;
const paragraph = ac.p;
const subheading = ac.h3;
const link = 'text-svc-web underline underline-offset-4';
const cell = 'p-4 border-t-2 border-[#111]/20';
const rowHead = `${cell} text-left font-bold text-sumi`;

const ArticleDomainOwnershipCheck: React.FC = () => {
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
            <time dateTime={modified} className={ac.dateJa}>更新日 {modified}</time>
          </div>
          <ArticleSummary service="web">ドメインが自社のものかは、WHOISの登録者名だけでなく、登録会社、管理画面に入れる人、更新の案内と請求の行き先の4つで確かめます。.jpと.co.jpはJPRS WHOIS、.comなどはICANN Lookupで調べ、登録者が伏せられていれば請求書やメールから登録会社を探します。制作会社の名義やアカウントだったときは、期限が近ければ先に更新を済ませ、DNSの設定を控えてから自社へ移します。</ArticleSummary>
          <p className="text-[#30343F] leading-[2] mb-8">ドメインは、ホームページのアドレスやメールアドレスの「@」から後ろに使う、インターネット上の住所です。制作会社にホームページを任せていると、そのドメインが誰の名義で、どこで更新されているのかを社内の誰も知らない、ということがよくあります。普段は困りませんが、制作会社を替えるときや、相手と連絡が取れなくなったときに初めて問題になります。IT担当者がいない会社でも確かめられるよう、見る場所と順番を整理します。</p>

          <ArticleToc service="web" items={[{"id":"sec-1","label":"「名義」は登録者・登録会社・管理画面の3つで考える"},{"id":"sec-2","label":"自社のものか確かめる5つの手順"},{"id":"sec-3","label":"確認した結果を1枚の表に残す"},{"id":"sec-4","label":"制作会社の名義やアカウントだったときの直し方"},{"id":"sec-5","label":"登録会社を移すときの注意"},{"id":"sec-6","label":"更新を忘れて期限が切れたらどうなるか"},{"id":"sec-7","label":"まとめ：名義・管理画面・請求の3つを自社に寄せる"},{"id":"faq","label":"よくある質問"}]}/>
          <h2 id="sec-1" className={heading}>1. 「名義」は登録者・登録会社・管理画面の3つで考える</h2>
          <p className={paragraph}>「ドメインの名義」と言うとき、ふつうは登録者（Registrant）を指します。ドメインを持っている人や会社として、登録の情報に載っている名前です。ただ、ドメインを動かせるかは名前だけでは決まりません。</p>
          <p className={paragraph}>ドメインは、登録会社を通して登録し、毎年更新します。.jpの場合、この登録会社を「指定事業者」と呼び、登録に使った1社が「管理指定事業者」になります。.comなどでは「レジストラ」と呼びます。更新や設定の変更は、その登録会社の管理画面から行います。名義が自社でも、管理画面に入れるのが制作会社だけなら、自社では何もできません。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="ドメインを動かすのに関わる3つのもの（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[600px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>ドメインを動かすのに関わる3つのもの</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">確かめるもの</th><th scope="col" className="p-4 text-left">意味</th><th scope="col" className="p-4 text-left">自社でないと困ること</th></tr></thead>
              <tbody>
                {[
                  ['登録者（名義）', 'ドメインを持っている人・会社として登録されている名前', '移管や名義の変更に、名義の人の承認が要る'],
                  ['登録会社（指定事業者・レジストラ）', 'ドメインの登録と更新を取り次ぐ会社', 'どこで更新しているか分からず、期限切れに気づけない'],
                  ['管理画面のアカウント', '登録会社のサイトにログインして設定を変えられる権限', '更新・設定変更・移管に必要なコードの発行ができない']
                ].map(([item, meaning, risk]) => <tr key={item}><th scope="row" className={rowHead}>{item}</th><td className={cell}>{meaning}</td><td className={cell}>{risk}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>このほか、DNS（ホームページやメールの行き先を決める設定）の管理場所も関わります。DNSは移すときの注意として5章で扱います。</p>

          <h2 id="sec-2" className={heading}>2. 自社のものか確かめる5つの手順</h2>
          <p className={paragraph}>次の5つを上から順に進めます。手順1と2は無料で、すぐにできます。</p>

          <h3 className={subheading}>手順1：ドメインの種類を見分ける</h3>
          <p className={paragraph}>メールアドレスの「@」から後ろを見ます。末尾が「.co.jp」「.jp」なら、JPRS（日本レジストリサービス）が管理するJPドメインです。「.com」「.net」などはgTLDと呼ばれ、ICANN（ドメインの世界的なルールを決める団体）のルールで動きます。種類で、調べる場所と期限切れの扱いが変わります。</p>

          <h3 className={subheading}>手順2：WHOISで登録者と有効期限を見る</h3>
          <p className={paragraph}>WHOIS（フーイズ）は、ドメインの登録情報を誰でも調べられる仕組みです。JPドメインは<a href="https://whois.jprs.jp/" className={link} target="_blank" rel="noopener">JPRS WHOIS</a>で、ドメイン名を入れて検索します。.jpなら[登録者名]、[有効期限]、[状態]の欄を、.co.jpなら[組織名]と[状態]の欄を見ます。.co.jpは、[状態]の括弧の中の日付が有効期限です。どちらも、[公開連絡窓口]や[登録担当者]に制作会社の名前や番号が出ていないかもあわせて見ておきます。</p>
          <p className={paragraph}>.comなどのgTLDは、ICANNが提供する<a href="https://lookup.icann.org/en" className={link} target="_blank" rel="noopener">ICANN Lookup</a>で調べます。ICANNは、2025年1月28日からRDAPという新しい仕組みを、WHOISに代わるgTLDの登録情報の提供元にすると案内しています。gTLDでは、登録者の名前や連絡先が伏せられて表示されることが多く、ここでは名義が分からないこともあります。そのときも、登録会社（Registrar）の名前と有効期限は確かめられるので、手順3に進みます。</p>
          <p className={paragraph}>なお、.jpにもgTLDにも、登録者の情報を表示しない、または登録会社の情報を代わりに出す仕組みがあります。登録者名が知らない会社でも、すぐに他社の名義と決めつけず、手順3と4で確かめます。</p>

          <h3 className={subheading}>手順3：登録会社を突き止める</h3>
          <p className={paragraph}>どの登録会社で契約しているかは、次の順に探すと見つかりやすくなります。</p>
          <ul className="list-disc pl-6 text-[#30343F] leading-[2] space-y-2">
            <li>WHOISの表示：gTLDならRegistrarの欄。JPドメインは、[公開連絡窓口]や担当者の欄が手がかりになります</li>
            <li>社内の支払い記録：「ドメイン」「更新」の文字が入った請求書やクレジットカードの明細</li>
            <li>社内のメール：「更新のお知らせ」「有効期限」などで、ドメイン名を入れて検索します</li>
            <li>制作会社への確認：どの登録会社で、誰のアカウントで管理しているかを、メールで聞きます</li>
          </ul>
          <p className={`${paragraph} mt-4`}>支払い記録がなく、制作会社に保守料をまとめて払っているなら、更新料はその中に入っていて、登録会社の契約者は制作会社だと考えられます。</p>

          <h3 className={subheading}>手順4：管理画面に自社でログインできるか確かめる</h3>
          <p className={paragraph}>登録会社の管理画面に、自社のアカウントでログインできるかを試します。ドメインの一覧に自社のドメインが出れば、自社で管理できています。ログインの情報が分からない、または制作会社のアカウントでしか見られないなら、自社では更新も移管もできない状態です。</p>
          <p className={paragraph}>アカウントのメールアドレスが、辞めた社員の個人のものになっていないかも確かめます。</p>

          <h3 className={subheading}>手順5：更新の案内と請求の行き先を確かめる</h3>
          <p className={paragraph}>最後に、更新の案内が誰に届いているかを確かめます。ICANNのルールでは、gTLDの登録会社は期限が切れる前に、登録者へ少なくとも2回、約1か月前と約1週間前に知らせることになっています。この連絡先が制作会社のメールアドレスなら、案内は自社に届きません。JPドメインも、登録会社の管理画面で、案内の送り先になっているメールアドレスを確かめておきます。</p>
          <p className={paragraph}>更新料を誰が払っているかも確かめます。カード払いなら、カードの期限切れにも注意します。</p>

          <h2 id="sec-3" className={heading}>3. 確認した結果を1枚の表に残す</h2>
          <p className={paragraph}>分かったことは、ドメインごとに次の表にまとめます。昔のキャンペーン用など、複数のドメインがあれば1つずつ作ります。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="ドメインの確認表（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[600px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>ドメインの確認表（ドメインごとに1つ）</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">項目</th><th scope="col" className="p-4 text-left">見る場所</th><th scope="col" className="p-4 text-left">望ましい状態</th></tr></thead>
              <tbody>
                {[
                  ['登録者（名義）', 'WHOIS、登録会社の管理画面', '自社の正式な会社名'],
                  ['有効期限', 'WHOIS（.co.jpは状態欄の括弧内）', '日付をカレンダーに入れ、1か月前に確認する'],
                  ['登録会社', 'WHOIS、請求書、メール', '会社名と問い合わせ先が分かっている'],
                  ['管理画面のアカウント', '登録会社のサイト', '自社のアカウントで入れ、ログイン情報を社内で保管している'],
                  ['アカウントの連絡先', '管理画面の登録情報', '退職で消えない会社の共有アドレス'],
                  ['更新料の支払い', '請求書、カード明細、保守契約', '誰がいつ払うかが決まっている'],
                  ['DNSの管理場所', '登録会社またはサーバー会社の管理画面', 'どこで、誰が変更できるかが分かっている'],
                  ['制作会社との取り決め', '契約書、見積書', '名義は自社、契約終了時の移し方が書いてある']
                ].map(([item, where, ok]) => <tr key={item}><th scope="row" className={rowHead}>{item}</th><td className={cell}>{where}</td><td className={cell}>{ok}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>IT機器やクラウドサービスの台帳があるなら、そこにドメインの行を足しておくと、担当者が替わっても引き継げます。</p>

          <h2 id="sec-4" className={heading}>4. 制作会社の名義やアカウントだったときの直し方</h2>
          <p className={paragraph}>自社のものでない項目があっても、慌てて制作会社との契約を解約しないでください。状態ごとに次の順で進めます。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="確認の結果ごとにやること（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[600px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>確認の結果ごとにやること</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">確認の結果</th><th scope="col" className="p-4 text-left">先にやること</th><th scope="col" className="p-4 text-left">そのあと</th></tr></thead>
              <tbody>
                {[
                  ['有効期限まで2か月を切っている', '今の名義・今の登録会社のまま更新してもらう', '更新が終わってから名義やアカウントの話を進める'],
                  ['名義は自社、管理画面は制作会社', 'ログイン情報の共有か、自社アカウントへの移し替えを頼む', '契約を続けるかどうかを決める'],
                  ['名義が制作会社', '名義を自社に変えてもらうよう、書面で頼む', '登録会社も移すなら5章の順番で進める'],
                  ['制作会社と連絡が取れない', '契約書と請求の記録を集め、登録会社に手続きを問い合わせる', '必要に応じて専門家に相談する']
                ].map(([state, first, next]) => <tr key={state}><th scope="row" className={rowHead}>{state}</th><td className={cell}>{first}</td><td className={cell}>{next}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>制作会社への依頼はメールで残します。ドメイン名、変更後の正式な会社名、自社の管理画面のアカウント、希望する時期、移す間にホームページとメールを止めないでほしいことを書き、費用がかかるなら金額も先に聞きます。</p>
          <p className={paragraph}>.co.jpは、国内で登記している会社が1社に1つだけ登録できるドメインなので、[組織名]はほぼ自社です。それでも、登録会社のアカウントと登録担当者は制作会社、という形はあり得るため、手順4と5は同じように確かめます。</p>
          <div className={ac.promo}>
            <img src={promoHeroSrc} alt="" className={ac.promoHero} loading="lazy" />
            <span aria-hidden="true" className={ac.promoLabel}>ARCLE TIP!</span>
            <p className={ac.promoTitle}>ドメインの管理ごと任せたい方へ</p>
            <p className={paragraph}>Arcleの月額制ホームページ制作では、ドメイン1つの取得・更新・管理と、独自ドメインのメールまで月額に含めています。他社で作ったホームページの更新・管理の引き継ぎにも対応し、今のサーバーやドメインの契約の状況を確かめたうえで、切り替えの手順を進めます。</p>
            <a href={service.href} className="inline-flex items-center gap-2 text-svc-web font-bold hover:underline underline-offset-4">Web制作の対応内容を確認する<ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
          </div>

          <h2 id="sec-5" className={heading}>5. 登録会社を移すときの注意</h2>
          <p className={paragraph}>登録会社を移す手続きを「移管」と呼びます。移管では、次の3つでつまずきやすくなります。</p>
          <h3 className={subheading}>認証コードには有効期限がある</h3>
          <p className={paragraph}>移管には、ドメインごとに発行される認証コード（AuthCode）が要ります。JPドメインでは、今の登録会社からJPRSに発行を頼んでもらい、通知されたコードを移し先の登録会社に伝えます。JPRSの説明では、コードの有効期限は発行の翌日から数えて35日目の終わりまでです。移し先を決めてから発行を頼みます。.comなどのgTLDでも、登録者が求めれば、登録会社は5日以内にコードを渡すことがICANNのルールで決まっています。</p>
          <h3 className={subheading}>ロックと、移せない期間がある</h3>
          <p className={paragraph}>JPドメインには、勝手に移されないようにする「指定事業者変更ロック」などの設定があり、かかっていればWHOISの[ロック状態]に表示されます。移す前に、今の登録会社で外してもらいます。gTLDは、登録や移管から60日以内だと移せないことがあります。登録者の情報を変えたあと60日間移せなくなる扱いもあり、ICANNのルールは、他社へ移すなら登録者の変更より先に移管を申し込むよう案内しています。順番は手続きの前に登録会社に確かめてください。</p>
          <h3 className={subheading}>DNSの設定を書き出してから動かす</h3>
          <p className={paragraph}>ホームページやメールが止まる原因になりやすいのはDNSです。ネームサーバーとDNSの設定（ホームページやメールの行き先、Google WorkspaceやMicrosoft 365用の設定など）を画面ごと控え、移したあとに同じ内容か、ホームページとメールが使えるかを確かめます。JPドメインのうち.co.jpなどは、移管のときに移し先で登録担当者の情報を作り直す必要がある、とJPRSが案内しています。</p>

          <h2 id="sec-6" className={heading}>6. 更新を忘れて期限が切れたらどうなるか</h2>
          <p className={paragraph}>更新が止まると、ホームページもメールも使えなくなるおそれがあります。取り戻せる期間は種類で違います。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="期限切れ・廃止のあとの扱い（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[600px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>期限切れ・廃止のあとの扱い（公式の説明より）</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">ドメインの種類</th><th scope="col" className="p-4 text-left">廃止・削除のあと</th><th scope="col" className="p-4 text-left">取り戻せる期間</th></tr></thead>
              <tbody>
                {[
                  ['.jp（汎用JP）', '廃止の期限の翌日から1か月間、廃止された状態になる', 'その状態になった月の1日から20日まで、登録回復の申請ができる'],
                  ['.co.jp（属性型JP）', '廃止日の翌日から6か月間、廃止された状態になる', 'その状態になった月の1日から20日まで、登録回復の申請ができる'],
                  ['.comなど（gTLD）', '期限切れのあと、登録会社はいつでも削除できる', '削除のあと30日間の回復期間がある']
                ].map(([type, after, recover]) => <tr key={type}><th scope="row" className={rowHead}>{type}</th><td className={cell}>{after}</td><td className={cell}>{recover}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>JPRSの説明では、JPドメインは有効期限までに廃止されなければ1年ずつ自動で更新されます。ただし、支払いが止まったときにいつ廃止の手続きが取られるかは、登録会社ごとに違います。gTLDは、期限切れのあとホームページやメールの行き先を止める期間を設けることが、ICANNのルールで決まっています。回復の料金は契約先で確かめてください。</p>
          <p className={paragraph}>JPRSの説明では、JPドメインは取り戻せる期間を過ぎると、同じ文字列を誰でも新しく登録できるようになります。第三者に取られると、名刺や古いリンクから自社と関係のないページに人が流れることもあります。</p>

          <h2 id="sec-7" className={heading}>まとめ：名義・管理画面・請求の3つを自社に寄せる</h2>
          <p className={paragraph}>自社ドメインが本当に自社のものかは、WHOISの登録者名に加えて、登録会社、管理画面に入れる人、更新の案内と請求の行き先で確かめます。制作会社の名義やアカウントだったときは、期限が近ければ先に更新を済ませ、書面で依頼し、DNSの設定を控えてから移します。まずはJPRS WHOISかICANN Lookupで自社のドメインを検索し、有効期限をカレンダーに入れるところから始めてください。</p>

          <section className="mt-14">
            <h2 id="faq" className={heading}>よくある質問</h2>
            <div className={ac.faq}>
              {faqs.map((faq) => <div key={faq.q}><h3 className={ac.faqQ}>{faq.q}</h3><p>{faq.a}</p></div>)}
            </div>
          </section>
          <ArticleSources service="web" items={[
            { label: 'JPRS WHOIS', url: 'https://whois.jprs.jp/' },
            { label: 'JPRS「JPRS WHOIS検索結果の表示例」', url: 'https://jprs.jp/about/dom-search/jprs-whois/whois-guide-view.html' },
            { label: 'JPRS「JPドメイン名の登録」', url: 'https://jprs.jp/registration/' },
            { label: 'JPRS「ドメイン名の管理指定事業者の変更」', url: 'https://jprs.jp/about/dom-rule/agent-change/index.html' },
            { label: 'JPRS「JPドメイン名のライフサイクル」', url: 'https://jprs.jp/about/dom-rule/lifecycle/' },
            { label: 'ICANN「ICANN Update: Launching RDAP; Sunsetting WHOIS」', url: 'https://www.icann.org/en/announcements/details/icann-update-launching-rdap-sunsetting-whois-27-01-2025-en' },
            { label: 'ICANN「Transfer Policy」', url: 'https://www.icann.org/en/contracted-parties/accredited-registrars/resources/domain-name-transfers/policy' },
            { label: 'ICANN「Expired Registration Recovery Policy」', url: 'https://www.icann.org/en/contracted-parties/consensus-policies/expired-registration-recovery-policy/expired-registration-recovery-policy-28-02-2013-en' }
          ]}/>
          <ArticleWorks service="web"/>
    <section className={ac.related}>
            <h2 className={ac.h2Flat.web}>関連記事</h2>
            <div className="space-y-3">
              <a href="/articles/google-business-profile-owner-transfer" className={ac.relatedLink}>Googleビジネスプロフィールのオーナー権限を取り戻す方法</a>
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

export default ArticleDomainOwnershipCheck;
