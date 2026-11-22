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

const title = 'IT担当の退職・引き継ぎチェックリスト｜辞める前に確かめる6つの項目';
// 画面の見出しには地域名を出さない（地域名はtitleとmetaだけ）
const pageTitle = 'ITに詳しい社員が辞めるときの引き継ぎチェックリスト';
const description = '愛知・東海の中小企業向けに、ITに詳しい社員が辞めるときの引き継ぎを解説します。管理者アカウント、ドメイン、契約と請求、パソコン、ネットワーク機器、日々の作業の6つの項目のチェックリストと、退職日から逆算した進め方、後任がいない場合の選び方をまとめました。';
const canonical = 'https://www.arcle.net/articles/it-handover-when-staff-leaves';
const published = '2026-11-23';
const modified = '2026-11-23';
const faqs = [
  { q: '退職まで時間がなく、引き継ぎ資料を作る余裕がありません。何から手を付ければよいですか？', a: '資料よりも先に、管理者アカウントを会社側のもう1人に付けることを優先します。次に、ドメインやクラウドサービスの契約の一覧と、支払いに使っているカードや口座を聞き取ります。細かな手順は、本人に画面を見せてもらいながら録画やメモで残す形でも構いません。' },
  { q: '辞めたあとで、管理者のパスワードが分からないと気づきました。どうすればよいですか？', a: '社内にほかの管理者がいれば、その人がパスワードを再設定できます。誰もいない場合は、各サービスが案内している管理者アカウントの復旧手続きを使います。手続きはサービスごとに違い、ドメインの所有を証明する作業などが求められることもあるため、公式のヘルプで確認してください。' },
  { q: '引き継ぎ資料に、パスワードを書いておいてもよいですか？', a: 'おすすめしません。資料は印刷や転送で広がりやすく、退職者の手元にも残ります。資料には「どのサービスか」「管理者は誰か」「パスワードの保管場所」だけを書き、パスワードそのものは会社で管理するパスワード管理ツールなどに移したうえで、退職日に変更します。' },
  { q: '辞めた人に、あとから分からないことを聞いてもよいですか？', a: '本人が応じてくれるなら問題ありませんが、好意だけに頼る形は長く続きません。聞く期間や回数、謝礼の有無を退職前に話し合っておくと、お互いに気持ちよく進められます。その場合も、退職者のアカウントを残して作業してもらうことは避け、必要な操作は社内の人が行います。' }
];
const heading = ac.h2.josys;
const paragraph = ac.p;
const subheading = ac.h3;
const link = 'text-svc-josys underline underline-offset-4';
const cell = 'p-4 border-t-2 border-[#111]/20';
const rowHead = `${cell} text-left font-bold text-sumi`;

const ArticleItHandover: React.FC = () => {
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
          <ArticleSummary service="josys">ITに詳しい社員が辞めるときは、資料を書いてもらう前に、管理者アカウント・ドメイン・契約と請求・パソコン・ネットワーク機器・日々の作業の6つの項目を一覧にします。最優先は管理者アカウントで、退職前に会社側のもう1人へ権限を付け、本人がいなくても入れるかを試します。パスワードは資料に書かず、会社で管理する場所に移します。後任がいなければ、社内の窓口と外部の支援を組み合わせます。</ArticleSummary>
          <p className="text-[#30343F] leading-[2] mb-8">IT担当者がいない会社では、パソコンやメールに詳しい社員が、本来の仕事の合間にITの面倒を見ていることがよくあります。その人が辞めることになると、「何を引き継げばよいのか、そもそも何をしてくれていたのか分からない」という状態になりがちです。この記事では、ITに詳しくない経営者や総務担当者でも進められるよう、辞める前に確かめる6つの項目と、退職日から逆算した進め方、後任がいない場合の選び方を整理します。</p>

          <ArticleToc service="josys" items={[{"id":"sec-1","label":"ITに詳しい社員が辞めると止まりやすいもの"},{"id":"sec-2","label":"辞める前に確かめる6つの項目"},{"id":"sec-3","label":"管理者アカウントは退職前に会社の手に戻す"},{"id":"sec-4","label":"退職日から逆算した引き継ぎの進め方"},{"id":"sec-5","label":"パスワードと資料の残し方"},{"id":"sec-6","label":"後任がいない会社の選び方"},{"id":"sec-7","label":"まとめ：一覧を作り、管理者を2人にしてから送り出す"},{"id":"faq","label":"よくある質問"}]}/>
          <h2 id="sec-1" className={heading}>1. ITに詳しい社員が辞めると止まりやすいもの</h2>
          <p className={paragraph}>ふだんの業務の引き継ぎなら、本人の担当業務を書き出せば大まかな範囲はつかめます。ITの引き継ぎが難しいのは、本人も「仕事」として意識していない作業が多いからです。たとえば、ルーターの設定を一度変えた、ドメインの更新の案内メールに毎年対応していた、新入社員のアカウントを作っていた、といった作業です。</p>
          <p className={paragraph}>こうした作業は、止まってもすぐには気づきません。困るのは数か月後です。よくあるのは次のような場面です。</p>
          <ul className="list-disc pl-6 text-[#30343F] leading-[2] space-y-2">
            <li>新しい社員のメールアカウントを作ろうとしたら、管理画面に入れる人がいない</li>
            <li>ドメインの更新の案内が辞めた人のアドレスに届いていて、ホームページとメールが止まる</li>
            <li>クラウドサービスの料金を、辞めた人の個人のカードで払っていた</li>
            <li>複合機やNAS（社内の共有ファイルを置く機器）の管理画面のパスワードが分からない</li>
          </ul>
          <p className={`${paragraph} mt-4`}>特に、管理者アカウントに入れなくなると、ほかの社員のパスワードの再設定もできなくなります。Microsoft 365では、ほかの管理者を含む全員のパスワードの再設定や、ドメインの追加と管理は、グローバル管理者（全体を管理できる最も強い権限）ができる操作とされています（<a href="https://learn.microsoft.com/ja-jp/microsoft-365/admin/add-users/about-admin-roles?view=o365-worldwide" className={link} target="_blank" rel="noopener">Microsoft Learn：Microsoft 365 管理センターの管理者ロールについて</a>）。だからこそ、本人がいるうちに確かめておく必要があります。</p>

          <h2 id="sec-2" className={heading}>2. 辞める前に確かめる6つの項目</h2>
          <p className={paragraph}>最初にするのは、引き継ぎ資料を書いてもらうことではなく、本人と一緒に「会社のITに何があるか」の一覧を作ることです。資料を一から書くのは時間がかかりますが、一覧なら1〜2時間の聞き取りでも大枠をつかめます。次の6つの項目に沿って聞いていくと、抜けを減らせます。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="IT担当の引き継ぎで確かめる6つの項目（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[680px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>IT担当の引き継ぎで確かめる6つの項目</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">項目</th><th scope="col" className="p-4 text-left">主な中身</th><th scope="col" className="p-4 text-left">確かめること</th></tr></thead>
              <tbody>
                {[
                  ['1. 管理者アカウント', 'Microsoft 365やGoogle Workspaceの管理者、会計・勤怠などのクラウドサービスの管理者', '管理者は誰か。本人のほかに入れる人がいるか'],
                  ['2. ドメイン・ホームページ・メール', 'ドメインの契約先、サーバー、ホームページの制作会社、メールの設定', '名義は会社か個人か。更新の案内はどのアドレスに届くか'],
                  ['3. 契約と請求', 'クラウドサービス、インターネット回線、複合機やソフトの保守契約', '支払いに使っているカードや口座。更新月と解約の条件'],
                  ['4. パソコンと周辺機器', '社員のパソコン、スマホ、プリンター、予備の機器', '誰がどの機器を使っているか。リースか購入か'],
                  ['5. ネットワーク機器', 'ルーター、Wi-Fiの機器、NAS、防犯カメラなど', '置き場所、管理画面のパスワードの保管先、設定を変えた記録'],
                  ['6. 日々の作業と年に一度の作業', 'バックアップの確認、入社・退職時のアカウント作成と停止、機器の更新', 'いつ、何を、どの画面で行っているか']
                ].map(([item, detail, check]) => <tr key={item}><th scope="row" className={rowHead}>{item}</th><td className={cell}>{detail}</td><td className={cell}>{check}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>一覧はExcelやスプレッドシートで構いません。IPA（情報処理推進機構）の「中小企業の情報セキュリティ対策ガイドライン」第4.0版には、付録として「資産管理台帳（サンプル）」があり、ひな形として使えます（<a href="https://www.ipa.go.jp/security/guide/sme/about.html" className={link} target="_blank" rel="noopener">IPA：中小企業の情報セキュリティ対策ガイドライン</a>）。最初から全部の欄を埋めようとせず、6つの項目の「何があるか」と「管理者は誰か」だけを先に埋めます。</p>
          <p className={paragraph}>聞き取りのときは「ほかに、年に一度だけしている作業はありますか」と必ず聞いてください。ドメインやソフトの更新、機器の保守契約など、年に一度の作業は本人も思い出しにくいものです。過去1年分のメールで「更新」「請求」「期限」などの語を探してもらうと、見つかりやすくなります。</p>

          <h2 id="sec-3" className={heading}>3. 管理者アカウントは退職前に会社の手に戻す</h2>
          <p className={paragraph}>6つの項目のうち、最初に手を付けるのは管理者アカウントです。ほかの項目は辞めたあとでも調べ直せますが、管理者アカウントに入れなくなると、調べること自体ができなくなるためです。</p>
          <h3 className={subheading}>Microsoft 365を使っている場合</h3>
          <p className={paragraph}>Microsoftは、グローバル管理者を割り当てる人を5人未満に抑えることを勧めています。あわせて、特定の人に結び付けない緊急用のアカウント（緊急アクセス用アカウント）を2つ以上用意することも勧めています（<a href="https://learn.microsoft.com/ja-jp/entra/identity/role-based-access-control/best-practices" className={link} target="_blank" rel="noopener">Microsoft Learn：Microsoft Entra ロールのベスト プラクティス</a>、<a href="https://learn.microsoft.com/ja-jp/entra/identity/role-based-access-control/security-emergency-access" className={link} target="_blank" rel="noopener">Microsoft Learn：緊急アクセス用管理者アカウントを管理する</a>）。</p>
          <p className={paragraph}>少人数の会社なら、まずは辞める人のほかに、経営者など社内のもう1人がグローバル管理者を持つ形を目指します。退職日より前に、その人が自分のアカウントで管理センターに入り、ユーザーの追加やパスワードの再設定ができるかを試します。辞める人のグローバル管理者の権限は、退職日に外します。</p>
          <h3 className={subheading}>Google Workspaceを使っている場合</h3>
          <p className={paragraph}>Googleは、複数の特権管理者（Google Workspaceの最も強い管理者）のアカウントを用意し、それぞれを別の人が管理することを勧めています。管理者アカウントを人と共有しないこと、日常の仕事に特権管理者のアカウントを使わないことも挙げています（<a href="https://knowledge.workspace.google.com/admin/users/security-best-practices-for-administrator-accounts?hl=ja" className={link} target="_blank" rel="noopener">Google Workspace 管理者ヘルプ：管理者アカウントのセキュリティに関するおすすめの方法</a>）。考え方はMicrosoft 365と同じで、辞める人以外にもう1人、特権管理者を持つ人を用意してから送り出します。</p>
          <h3 className={subheading}>本人のスマホに付いた多要素認証に注意する</h3>
          <p className={paragraph}>見落としやすいのが、多要素認証（パスワードのほかにスマホなどで本人確認する仕組み）です。管理者アカウントの確認コードが、辞める人の個人のスマホに届く設定になっていることがあります。その場合、パスワードを聞いていても、退職後はサインインできません。</p>
          <p className={paragraph}>共用の管理用アカウントを残す場合は、確認の方法を会社の端末や、会社で管理するセキュリティキーに付け替えます。多要素認証の始め方は、<a href="/articles/sme-password-management-mfa" className={link}>中小企業のパスワード管理と多要素認証の始め方</a>でも紹介しています。</p>
          <p className={paragraph}>会計や勤怠、ネットバンキングなど、ほかのクラウドサービスも同じ考え方です。管理者が1人だけになっていないか、確認コードの届け先が個人の端末になっていないかを、項目1の一覧で1つずつ確かめます。</p>

          <h2 id="sec-4" className={heading}>4. 退職日から逆算した引き継ぎの進め方</h2>
          <p className={paragraph}>引き継ぎは、退職日の直前にまとめて行うと、試す時間が残りません。次の表は、退職まで1か月ほどある場合の進め方の例です。期間が短いときも、この順番は変えずに詰めて進めます。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="退職日から逆算した引き継ぎの進め方（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[640px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>退職日から逆算した引き継ぎの進め方（例）</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">時期</th><th scope="col" className="p-4 text-left">すること</th></tr></thead>
              <tbody>
                {[
                  ['退職が決まったら', '引き継ぐ相手（社内の窓口）を決め、本人と6つの項目の一覧を作る'],
                  ['退職の2〜3週間前', '社内の窓口に管理者の権限を付ける。契約の名義、支払い方法、更新の案内の届け先を会社のものに変える'],
                  ['最終週', '社内の窓口が自分のアカウントで管理画面に入り、よく使う操作を本人の前で試す。手順を画面の録画やメモで残す'],
                  ['退職日', '本人のアカウントを止め、管理者の権限を外す。本人が知っていた共用のパスワードを変える'],
                  ['退職後1か月', '請求や更新の案内が会社に届くかを確かめる。困ったことを一覧に書き足す']
                ].map(([when, todo]) => <tr key={when}><th scope="row" className={rowHead}>{when}</th><td className={cell}>{todo}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>最終週に「本人の前で試す」のがいちばん大切です。説明を聞いただけでは、実際に操作すると画面が違う、権限が足りないといったことがよく起きます。本人がいるうちなら、その場で直せます。</p>
          <p className={paragraph}>退職日に本人のMicrosoft 365のアカウントを止めるときの手順は、<a href="/articles/retired-employee-m365-account" className={link}>退職者のMicrosoft 365アカウントの止め方とデータの引き継ぎ</a>で詳しく紹介しています。本人が使っていたパソコンをほかの人に渡す場合は、データの扱いも先に決めておきます。</p>

          <h2 id="sec-5" className={heading}>5. パスワードと資料の残し方</h2>
          <p className={paragraph}>引き継ぎでよくあるのが、すべてのIDとパスワードを一覧にしたExcelを受け取る形です。手軽ですが、そのファイルが転送や印刷で広がると、誰でも会社のサービスに入れてしまいます。退職した本人の手元にも同じ内容が残ります。</p>
          <p className={paragraph}>おすすめは、資料とパスワードを分けることです。資料には「どのサービスか」「管理者は誰か」「パスワードはどこに保管しているか」だけを書きます。パスワードそのものは、会社で契約したパスワード管理ツールなど、限られた人だけが開ける場所に移します。そのうえで、本人が知っていたパスワードは退職日に変更します。</p>
          <div className={ac.box}>
            <p className={ac.boxTitle}>引き継ぎが終わったかを確かめるリスト</p>
            <ul className="space-y-2 text-[#30343F] leading-[2]">
              {[
                '6つの項目の一覧があり、それぞれに会社側の担当者の名前が入っている',
                'Microsoft 365やGoogle Workspaceの管理者が、辞める人のほかに1人以上いる',
                '管理者アカウントの確認コードが、辞める人の個人のスマホに届かない',
                'ドメインやクラウドサービスの更新の案内が、会社で読めるアドレスに届く',
                '支払いに辞める人の個人のカードを使っているサービスがない',
                'ルーターやNASなどの管理画面に、社内の窓口が入れることを試した',
                '本人が知っていた共用のパスワードを、退職日に変更する予定を立てた'
              ].map((item) => <li key={item} className="flex gap-3"><span aria-hidden="true" className={ac.check} />{item}</li>)}
            </ul>
          </div>
          <p className={paragraph}>手順の資料は、きれいな文章にこだわらなくて構いません。本人が操作する画面を録画しながら説明してもらうだけでも、あとで見返せる記録になります。大切なのは、資料を1か所にまとめ、どこにあるかを社内の窓口と経営者の両方が知っていることです。</p>

          <h2 id="sec-6" className={heading}>6. 後任がいない会社の選び方</h2>
          <p className={paragraph}>少人数の会社では、ITに詳しい後任がすぐに見つからないことのほうが多いでしょう。その場合でも、「管理者の権限を持ち、外部と連絡を取る人」は社内に1人決めておきます。操作に詳しい必要はなく、権限と一覧を預かる役割です。そのうえで、日々の作業を誰が担うかを次のように考えます。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="後任がいない場合の選び方（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[640px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>後任がいない場合の選び方の目安</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">選び方</th><th scope="col" className="p-4 text-left">向いている状況</th><th scope="col" className="p-4 text-left">気を付ける点</th></tr></thead>
              <tbody>
                {[
                  ['社内の別の社員に任せる', '一覧の作業が少なく、手順が決まっている', '本来の仕事との兼ね合い。その人が辞めると同じことが起きる'],
                  ['IT担当を採用する', '社員が多く、社内にいてほしい作業が毎日ある', '採用までの期間と費用。採用できても1人に集中する'],
                  ['外部に任せる', '作業は多くないが、詳しい人に相談したい', '任せる範囲と、管理者の権限を誰が持つかを契約前に決める']
                ].map(([way, fit, note]) => <tr key={way}><th scope="row" className={rowHead}>{way}</th><td className={cell}>{fit}</td><td className={cell}>{note}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>外部に任せる場合も、管理者の権限をすべて外部に渡すのではなく、会社側にも管理者を残しておくと安心です。今回のように担当が替わっても、会社が自分で入れる状態を保てます。費用の比べ方は、<a href="/articles/josys-cost-vs-in-house" className={link}>情シス代行の料金と社内IT担当の採用費用の比べ方</a>で整理しています。</p>
          <div className={ac.promo}>
            <img src={promoHeroSrc} alt="" className={ac.promoHero} loading="lazy" />
            <span aria-hidden="true" className={ac.promoLabel}>ARCLE TIP!</span>
            <p className={ac.promoTitle}>詳しい社員が辞めたあとの相談先が欲しい方へ</p>
            <p className={paragraph}>Arcleの情シス代行では、Microsoft 365・Google Workspaceの管理者設定とアカウント管理や、アカウント・ライセンスの棚卸しをお手伝いしています。ライトプランは月額3万円〜（税抜）で、IT相談窓口としてメールやチャット、リモート操作でご相談いただけます。訪問でのサポートにも対応しています。</p>
            <a href={service.href} className="inline-flex items-center gap-2 text-svc-josys font-bold hover:underline underline-offset-4">情シス代行の対応内容を確認する<ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
          </div>

          <h2 id="sec-7" className={heading}>まとめ：一覧を作り、管理者を2人にしてから送り出す</h2>
          <p className={paragraph}>ITに詳しい社員が辞めるときは、管理者アカウント、ドメイン・ホームページ・メール、契約と請求、パソコンと周辺機器、ネットワーク機器、日々の作業の6つの項目を、本人と一緒に一覧にすることから始めます。最優先は管理者アカウントで、会社側のもう1人に権限を付け、本人がいるうちに試します。パスワードは資料に書かずに会社で管理する場所へ移し、退職日に変更します。まずは、本人との1時間の聞き取りの予定を入れてみてください。</p>

          <section className="mt-14">
            <h2 id="faq" className={heading}>よくある質問</h2>
            <div className={ac.faq}>
              {faqs.map((faq) => <div key={faq.q}><h3 className={ac.faqQ}>{faq.q}</h3><p>{faq.a}</p></div>)}
            </div>
          </section>
          <ArticleSources service="josys" items={[
            { label: "Microsoft Learn「Microsoft 365 管理センターの管理者ロールについて」", url: "https://learn.microsoft.com/ja-jp/microsoft-365/admin/add-users/about-admin-roles?view=o365-worldwide" },
            { label: "Microsoft Learn「Microsoft Entra ロールのベスト プラクティス」", url: "https://learn.microsoft.com/ja-jp/entra/identity/role-based-access-control/best-practices" },
            { label: "Microsoft Learn「緊急アクセス用管理者アカウントを管理する」", url: "https://learn.microsoft.com/ja-jp/entra/identity/role-based-access-control/security-emergency-access" },
            { label: "Google Workspace 管理者ヘルプ「管理者アカウントのセキュリティに関するおすすめの方法」", url: "https://knowledge.workspace.google.com/admin/users/security-best-practices-for-administrator-accounts?hl=ja" },
            { label: "IPA「中小企業の情報セキュリティ対策ガイドライン」", url: "https://www.ipa.go.jp/security/guide/sme/about.html" }
          ]}/>
          <ArticleWorks service="josys"/>
    <section className={ac.related}>
            <h2 className={ac.h2Flat.josys}>関連記事</h2>
            <div className="space-y-3">
              <a href="/articles/retired-employee-m365-account" className={ac.relatedLink}>退職者のMicrosoft 365アカウントの止め方とデータの引き継ぎ</a>
              <a href="/articles/josys-cost-vs-in-house" className={ac.relatedLink}>情シス代行の料金と社内IT担当の採用費用の比べ方</a>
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

export default ArticleItHandover;
