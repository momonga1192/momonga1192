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

const title = 'Microsoft 365の迷惑メール設定｜不審なメールを減らす6つの手順';
// 画面の見出しには地域名を出さない（地域名はtitleとmetaだけ）
const pageTitle = 'Microsoft 365で不審なメールを減らす設定';
const description = '愛知・東海の中小企業向けに、Microsoft 365で不審なメールを減らす設定を解説します。最初から入っている迷惑メール対策の中身、事前設定のセキュリティポリシー、外部の表示、報告ボタン、SPF・DKIM・DMARC、誤判定の直し方まで6つの手順にまとめました。';
const canonical = 'https://www.arcle.net/articles/m365-phishing-settings';
const published = '2026-11-30';
const modified = '2026-11-30';
const faqs = [
  { q: '何も設定していなくても、Microsoft 365の迷惑メール対策は効いていますか？', a: '効いています。迷惑メール・ウイルス・なりすましへの組み込みの保護が、最初から有効です。この記事の手順は、それを推奨の設定に引き上げ、社員の報告とドメインの認証で補うためのものです。' },
  { q: '取引先のメールが迷惑メールフォルダーに入ってしまいます。どうすればよいですか？', a: '受け取った人が「迷惑メールではない」と報告し、差出人をセーフリストに入れます。会社全体で起きるなら、管理者がMicrosoftへ誤判定として申請します。判定を素通りさせるルールは、詐欺メールも通すため最後の手段です。' },
  { q: 'Business Basicでも、この記事の設定はできますか？', a: '事前設定のセキュリティポリシー、外部の表示、報告ボタン、SPF・DKIM・DMARCは、Defender for Office 365がなくても設定できます。安全なリンクや偽装の保護は上位の機能のため、使えるかは公式のプラン比較で確認してください。' }
];
const heading = ac.h2.josys;
const paragraph = ac.p;
const subheading = ac.h3;
const link = 'text-svc-josys underline underline-offset-4';

const ArticleM365PhishingSettings: React.FC = () => {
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
          <ArticleSummary service="josys">Microsoft 365には迷惑メール対策が最初から入っていますが、推奨の強さにするには管理者の設定が要ります。事前設定のセキュリティポリシーを有効にし、構成アナライザーで弱い設定を確かめ、社外からのメールに「外部」の表示を付けます。さらに社員の報告ボタン、自社ドメインのSPF・DKIM・DMARC、ブロックの一覧を整える6つの手順で進めます。</ArticleSummary>
          <p className="text-[#30343F] leading-[2] mb-8">取引先を名乗る請求書のメールや、Microsoft 365のサインイン画面をまねたメールに、ひやりとしたことはないでしょうか。Microsoft 365には迷惑メールを止める仕組みが入っていますが、初期のままでは推奨の設定になっていない部分があります。IT担当者がいない会社でも進められるよう、管理者が行う6つの手順と、誤判定の直し方、社員に伝えるルールを整理します。</p>

          <ArticleToc service="josys" items={[{"id":"sec-1","label":"Microsoft 365に最初から入っている迷惑メール対策"},{"id":"sec-2","label":"設定を始める前に確かめる4つのこと"},{"id":"sec-3","label":"不審なメールを減らす6つの手順"},{"id":"sec-4","label":"必要なメールが迷惑メールに入るときの直し方"},{"id":"sec-5","label":"社員に伝えておく3つのルール"},{"id":"sec-6","label":"設定したあとの見直し表"},{"id":"sec-7","label":"まとめ：推奨の設定に上げ、報告と認証で補う"},{"id":"faq","label":"よくある質問"}]}/>
          <h2 id="sec-1" className={heading}>1. Microsoft 365に最初から入っている迷惑メール対策</h2>
          <p className={paragraph}>Exchange Online（Microsoft 365のメールの仕組み）を使う組織には、迷惑メール、ウイルス、なりすましメールへの「組み込みの保護」が最初から有効になっています（<a href="https://learn.microsoft.com/ja-jp/defender-office-365/eop-about" className={link} target="_blank" rel="noopener">Microsoft Learn：組み込みのセキュリティ機能</a>）。判定されたメールは、社員の迷惑メールフォルダーか、「検疫」という隔離場所に送られます。フィッシング（偽のログイン画面などで情報をだまし取る詐欺）の可能性が高いメールは常に検疫に送られ、既定では管理者しか操作できません。</p>
          <p className={paragraph}>上位の保護として「Defender for Office 365」もあります。リンクを開く時点で安全か確かめる「安全なリンク」、添付ファイルを開く前に調べる「安全な添付ファイル」、社長や取引先になりすましたメールを見分ける「偽装の保護」などで、プラン1はMicrosoft 365 Business Premiumに含まれます（<a href="https://learn.microsoft.com/ja-jp/defender-office-365/mdo-about" className={link} target="_blank" rel="noopener">Microsoft Learn：Defenderが必要な理由</a>）。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="組み込みの保護とDefender for Office 365の違い（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[600px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>組み込みの保護とDefender for Office 365でできること</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">機能</th><th scope="col" className="p-4 text-left">組み込みの保護</th><th scope="col" className="p-4 text-left">Defender（プラン1）</th></tr></thead>
              <tbody>
                {[
                  ['迷惑メール・ウイルスの判定', 'あり（既定で有効）', 'あり'],
                  ['なりすましの判定', 'あり（既定で有効）', 'あり'],
                  ['事前設定のセキュリティポリシー', 'あり（有効にする操作が要る）', 'あり'],
                  ['安全なリンク・安全な添付ファイル', 'なし', 'あり'],
                  ['社長や取引先への偽装の保護', 'なし', 'あり']
                ].map(([label, eop, mdo]) => <tr key={label}><th scope="row" className="p-4 border-t-2 border-[#111]/20 text-left font-bold text-sumi">{label}</th><td className="p-4 border-t-2 border-[#111]/20">{eop}</td><td className="p-4 border-t-2 border-[#111]/20">{mdo}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>この記事の手順は、組み込みの保護だけでも進められるものを中心にしています。</p>

          <h2 id="sec-2" className={heading}>2. 設定を始める前に確かめる4つのこと</h2>
          <p className={paragraph}>設定は会社全体のメールに影響します。始める前に、次の4つを確かめておきます。</p>
          <ul className="list-disc pl-6 text-[#30343F] leading-[2] space-y-2">
            <li>管理者の権限を持つアカウントを誰が持ち、多要素認証が付いているか</li>
            <li>契約しているプラン（Business Basic・Standard・Premiumなど）</li>
            <li>自社ドメインのDNS（ドメインの設定）をどこで変えられるか</li>
            <li>Microsoft 365の手前に、別のメールフィルターのサービスや機器を置いていないか</li>
          </ul>
          <p className={`${paragraph} mt-4`}>4つめは見落としがちです。別のフィルターを通している場合、Microsoft 365側の判定とぶつかり、正しいメールまで迷惑メール扱いになることがあります。その場合は、提供元の手順に沿って設定を合わせます。</p>

          <h2 id="sec-3" className={heading}>3. 不審なメールを減らす6つの手順</h2>
          <p className={paragraph}>設定は、ブラウザーで開く「Microsoft Defender ポータル」（security.microsoft.com）で行います。「メールとコラボレーション」→「ポリシーとルール」→「脅威ポリシー」が主な入口です。画面の名前は変わることがあるため、迷ったら各手順の公式ページで確かめてください。</p>

          <h3 className={subheading}>手順1：事前設定のセキュリティポリシー（Standard）を有効にする</h3>
          <p className={paragraph}>「事前設定のセキュリティポリシー」は、Microsoftの推奨値をまとめて当てはめる仕組みです。「Standard」と、より厳しい「厳密」があり、Defender for Office 365がなくても使えます。ただし、有効にして対象のユーザーを選ぶまで、誰にも適用されません（<a href="https://learn.microsoft.com/ja-jp/defender-office-365/preset-security-policies" className={link} target="_blank" rel="noopener">Microsoft Learn：事前設定されたセキュリティ ポリシー</a>）。</p>
          <p className={paragraph}>細かい値を1つずつ決めるより、まずStandardを全員に当てはめるのが現実的です。厳密は必要なメールまで止まりやすいため、狙われやすい経営者や経理の担当者に絞って試します。事前設定のポリシーは自分で作ったポリシーより優先されるので、以前に作った許可の設定があれば控えておきましょう。</p>

          <h3 className={subheading}>手順2：構成アナライザーで弱い設定を確かめる</h3>
          <p className={paragraph}>「構成アナライザー」は、今の設定を推奨値と比べ、弱い項目を一覧にする画面です。手順3の外部の表示や、手順5のDKIMの状態も対象で、推奨の値をその場で適用することもできます（<a href="https://learn.microsoft.com/ja-jp/defender-office-365/configuration-analyzer-for-security-policies" className={link} target="_blank" rel="noopener">Microsoft Learn：構成アナライザー</a>）。</p>

          <h3 className={subheading}>手順3：社外からのメールに「外部」の表示を付ける</h3>
          <p className={paragraph}>社長や同僚を名乗る詐欺メールは、社外から届いても見た目では気づきにくいものです。Microsoft 365には、社外からのメールに「外部」の表示を付ける機能があり、Outlookやスマホのアプリなどで表示されます。Exchange OnlineのPowerShell（コマンドで設定する画面）で「Set-ExternalInOutlook -Enabled $true」を実行すると有効になり、表示まで24〜48時間かかる場合があります（<a href="https://learn.microsoft.com/ja-jp/powershell/module/exchange/set-externalinoutlook" className={link} target="_blank" rel="noopener">Microsoft Learn：Set-ExternalInOutlook</a>）。メールのルールで件名に「［外部］」などを付けている場合は、表示が重なるので先にそのルールを止めます。</p>

          <h3 className={subheading}>手順4：社員が不審なメールを報告できるようにする</h3>
          <p className={paragraph}>仕組みをすり抜けたメールに最初に気づくのは、受け取った社員です。Outlookには「報告」のボタンが組み込まれていて、新しいOutlook for Windows、ブラウザー版、スマホのアプリなどで使えます（<a href="https://learn.microsoft.com/ja-jp/defender-office-365/submissions-outlook-report-messages" className={link} target="_blank" rel="noopener">Microsoft Learn：Outlook で疑わしいメールを報告する</a>）。迷惑メールとして報告すると迷惑メールフォルダーに移り、フィッシングとして報告すると削除されます。</p>
          <p className={paragraph}>管理者は「ユーザーが報告した設定」で、報告をMicrosoftだけでなく社内の報告用メールボックスにも届けられます（<a href="https://learn.microsoft.com/ja-jp/defender-office-365/submissions-user-reported-messages-custom-mailbox" className={link} target="_blank" rel="noopener">Microsoft Learn：ユーザーが報告したメッセージ設定</a>）。社内にも届けば、同じメールがほかの人に届いていないかを確かめられます。</p>

          <h3 className={subheading}>手順5：自社ドメインのSPF・DKIM・DMARCを整える</h3>
          <p className={paragraph}>手順5は、自社のアドレスをかたったメールを相手に信用させないための設定です。SPF・DKIM・DMARCは、メールが本当にそのドメインから送られたかを受け取った側が確かめる仕組みで、自社ドメインのDNSに設定します。</p>
          <ul className="list-disc pl-6 text-[#30343F] leading-[2] space-y-2">
            <li>SPF：自社のメールを送ってよいサーバーを登録します。</li>
            <li>DKIM：送るメールに電子署名を付けます。自社ドメインは、DNSに2つのCNAMEレコードを追加して有効にする必要があります（<a href="https://learn.microsoft.com/ja-jp/defender-office-365/email-authentication-dkim-configure" className={link} target="_blank" rel="noopener">Microsoft Learn：DKIM の設定</a>）。</li>
            <li>DMARC：確かめられなかったメールの扱いを、受け取った側に示します。Microsoftは「p=none」（様子を見る）から始め、「p=quarantine」「p=reject」へ段階的に上げる進め方を案内しています（<a href="https://learn.microsoft.com/ja-jp/defender-office-365/email-authentication-dmarc-configure" className={link} target="_blank" rel="noopener">Microsoft Learn：DMARC の設定</a>）。</li>
          </ul>
          <p className={`${paragraph} mt-4`}>フォームや請求書のサービスなど、Microsoft 365以外から自社ドメインのメールを送っている場合は、SPFにそれらも含めます。漏れがあると、自社の正しいメールが相手先で迷惑メールになります。</p>

          <h3 className={subheading}>手順6：ブロックしたい送信者を一覧に登録する</h3>
          <p className={paragraph}>同じ送信元から不審なメールが何度も届くときは、管理者が「テナントの許可/ブロック一覧」に登録して、会社全体で止めます。ブロックは5分以内に反映され、アドレスやドメインの期限は既定で30日です。最長90日か、期限なしも選べます（<a href="https://learn.microsoft.com/ja-jp/defender-office-365/tenant-allow-block-list-about" className={link} target="_blank" rel="noopener">Microsoft Learn：テナントの許可/ブロック一覧</a>）。反対に「許可」は慎重に登録します。Microsoftは、不要な許可は悪意のあるメールまで通すおそれがあると注意しています。</p>
          <div className={ac.promo}>
            <img src={promoHeroSrc} alt="" className={ac.promoHero} loading="lazy" />
            <span aria-hidden="true" className={ac.promoLabel}>ARCLE TIP!</span>
            <p className={ac.promoTitle}>メールの設定を任せたい方へ</p>
            <p className={paragraph}>Arcleの情シス代行では、Microsoft 365の管理とセキュリティ対策をお手伝いしています。迷惑メールの設定や、社員からの「このメールは大丈夫？」という相談も、メールやチャット、リモート操作で受け付けています。</p>
            <a href={service.href} className="inline-flex items-center gap-2 text-svc-josys font-bold hover:underline underline-offset-4">情シス代行の対応内容を確認する<ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
          </div>

          <h2 id="sec-4" className={heading}>4. 必要なメールが迷惑メールに入るときの直し方</h2>
          <p className={paragraph}>設定を強めると、取引先のメールが迷惑メールや検疫に入ることがあります。判定そのものを緩めず、影響の小さい方法から試します。</p>
          <ol className="list-decimal pl-6 text-[#30343F] leading-[2] space-y-3">
            <li><strong className="text-sumi">受け取った人が報告する：</strong>報告ボタンで「迷惑メールではない」と報告し、差出人を自分の差出人セーフリストに入れます。</li>
            <li><strong className="text-sumi">管理者が誤判定を申請する：</strong>複数の人で起きるなら、Defender ポータルの「申請」からMicrosoftに送ります。結果に応じて、許可の登録が作られる場合があります。</li>
            <li><strong className="text-sumi">検疫から取り出す：</strong>管理者が中身を確かめて取り出します。高確度のフィッシングと判定されたものは、既定では管理者しか操作できません。</li>
          </ol>
          <p className={`${paragraph} mt-4`}>取引先のメールがフィッシングと判定されるときは、相手のアカウントが乗っ取られている可能性もあります。電話など別の手段で確かめてから取り出しましょう。迷惑メールの判定を素通りさせるメールのルールは、本物の詐欺メールも通すため最後の手段にします。</p>

          <h2 id="sec-5" className={heading}>5. 社員に伝えておく3つのルール</h2>
          <p className={paragraph}>設定しても、すべての詐欺メールを止められるわけではありません。設定と同じ日に、次の3つを社員に伝えます。</p>
          <div className={ac.box}>
            <p className={ac.boxTitle}>社員に伝えるルール</p>
            <ul className="space-y-2 text-[#30343F] leading-[2]">
              {[
                '社長や同僚を名乗るのに「外部」の表示があるメールや、振込先の変更・至急の支払いを求めるメールは、電話や対面で本人に確かめる',
                'メールのリンクから開いた画面で、Microsoft 365のパスワードを入力しない',
                '怪しいと思ったら報告ボタンを押す。開いてしまったら、すぐ管理者に知らせる（責めない）'
              ].map((item) => <li key={item} className="flex gap-3"><span aria-hidden="true" className={ac.check} />{item}</li>)}
            </ul>
          </div>
          <p className={paragraph}>叱られると思うと、報告が遅れます。パスワードを盗まれても、多要素認証（スマホなどでも本人確認する仕組み）があれば乗っ取りを防ぎやすくなります。<a href="/articles/sme-password-management-mfa" className={link}>中小企業のパスワード管理と多要素認証の始め方</a>も参考にしてください。</p>

          <h2 id="sec-6" className={heading}>6. 設定したあとの見直し表</h2>
          <p className={paragraph}>迷惑メールの手口も、管理画面も変わっていきます。一度で終わりにせず、次の表を目安に見直します。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="設定したあとの見直し表（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[560px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>迷惑メール対策の見直し表</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">頻度</th><th scope="col" className="p-4 text-left">確認すること</th><th scope="col" className="p-4 text-left">見る場所</th></tr></thead>
              <tbody>
                {[
                  ['報告が来たとき', '同じメールがほかの人に届いていないか', '報告用メールボックス'],
                  ['月に1回', '検疫に必要なメールがたまっていないか', '検疫'],
                  ['月に1回', '推奨より弱い設定が増えていないか', '構成アナライザー'],
                  ['入社のとき', '新しい人が事前設定のポリシーの対象か', '事前設定のセキュリティポリシー'],
                  ['送信サービスを増やしたとき', 'SPFに追加したか', 'ドメインのDNS']
                ].map(([when, what, where]) => <tr key={when + what}><th scope="row" className="p-4 border-t-2 border-[#111]/20 text-left font-bold text-sumi">{when}</th><td className="p-4 border-t-2 border-[#111]/20">{what}</td><td className="p-4 border-t-2 border-[#111]/20">{where}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>手順1の対象をグループ単位で選んでおくと、入社した人をグループに入れるだけで済みます。</p>

          <h2 id="sec-7" className={heading}>まとめ：推奨の設定に上げ、報告と認証で補う</h2>
          <p className={paragraph}>Microsoft 365には迷惑メール対策が最初から入っていますが、推奨の強さにするには管理者の設定が要ります。事前設定のセキュリティポリシー、構成アナライザー、外部の表示、報告ボタン、SPF・DKIM・DMARC、ブロックの一覧の6つの手順で進め、誤判定は影響の小さい方法から直します。まずは、管理者のアカウントと契約しているプランを確かめるところから始めてみてください。</p>

          <section className="mt-14">
            <h2 id="faq" className={heading}>よくある質問</h2>
            <div className={ac.faq}>
              {faqs.map((faq) => <div key={faq.q}><h3 className={ac.faqQ}>{faq.q}</h3><p>{faq.a}</p></div>)}
            </div>
          </section>
          <ArticleSources service="josys" items={[
            { label: "Microsoft Learn「すべてのクラウド メールボックスの組み込みのセキュリティ機能」", url: "https://learn.microsoft.com/ja-jp/defender-office-365/eop-about" },
            { label: "Microsoft Learn「Office 365にMicrosoft Defenderが必要な理由」", url: "https://learn.microsoft.com/ja-jp/defender-office-365/mdo-about" },
            { label: "Microsoft Learn「事前設定されたセキュリティ ポリシー」", url: "https://learn.microsoft.com/ja-jp/defender-office-365/preset-security-policies" },
            { label: "Microsoft Learn「脅威ポリシーの構成アナライザー」", url: "https://learn.microsoft.com/ja-jp/defender-office-365/configuration-analyzer-for-security-policies" },
            { label: "Microsoft Learn「Set-ExternalInOutlook」", url: "https://learn.microsoft.com/ja-jp/powershell/module/exchange/set-externalinoutlook" },
            { label: "Microsoft Learn「管理者向け Outlook でフィッシングと疑わしいメールを報告する」", url: "https://learn.microsoft.com/ja-jp/defender-office-365/submissions-outlook-report-messages" },
            { label: "Microsoft Learn「ユーザーが報告したメッセージ設定を構成する」", url: "https://learn.microsoft.com/ja-jp/defender-office-365/submissions-user-reported-messages-custom-mailbox" },
            { label: "Microsoft Learn「カスタム ドメインで DKIM をメールに使用する方法」", url: "https://learn.microsoft.com/ja-jp/defender-office-365/email-authentication-dkim-configure" },
            { label: "Microsoft Learn「Microsoft 365 で電子メールを検証するように DMARC を設定する」", url: "https://learn.microsoft.com/ja-jp/defender-office-365/email-authentication-dmarc-configure" },
            { label: "Microsoft Learn「テナントの許可/ブロック一覧で許可とブロックを管理する」", url: "https://learn.microsoft.com/ja-jp/defender-office-365/tenant-allow-block-list-about" }
          ]}/>
          <ArticleWorks service="josys"/>
    <section className={ac.related}>
            <h2 className={ac.h2Flat.josys}>関連記事</h2>
            <div className="space-y-3">
              <a href="/articles/sme-password-management-mfa" className={ac.relatedLink}>中小企業のパスワード管理と多要素認証の始め方</a>
              <a href="/articles/shared-mailbox-info-address" className={ac.relatedLink}>info@などの共有メールアドレスを複数人で管理する方法</a>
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

export default ArticleM365PhishingSettings;
