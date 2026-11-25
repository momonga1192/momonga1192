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

const title = 'SECURITY ACTIONの宣言方法｜二つ星まで進める5つの手順';
// 画面の見出しには地域名を出さない（地域名はtitleとmetaだけ）
const pageTitle = 'SECURITY ACTIONの自己宣言のしかたと使いどころ';
const description = '愛知・東海の中小企業向けに、IPAのSECURITY ACTIONの自己宣言のしかたを解説します。一つ星と二つ星の違い、GビズIDの取得から申し込みまでの5つの手順、自社診断と基本方針の準備、補助金での使いどころ、宣言後にすることをまとめました。';
const canonical = 'https://www.arcle.net/articles/security-action-declaration';
const published = '2026-11-26';
const modified = '2026-11-26';
const faqs = [
  { q: 'SECURITY ACTIONの宣言にお金はかかりますか？', a: 'ロゴマークは無料で使えます。申し込みに使うGビズIDも、利用料は無料とされています（将来も無料とは保証しないとの注記があります）。' },
  { q: '一つ星で宣言したあと、二つ星に変えられますか？', a: 'IPAの二つ星のページで、一つ星から二つ星へステップアップする方法は、お問い合わせのページで案内されています。なお、一つ星と二つ星を同時に申し込むことと、両方のロゴを同時に使うことはできません。' },
  { q: 'ホームページがなくても、二つ星を宣言できますか？', a: '二つ星では情報セキュリティ基本方針を外部に公開する必要がありますが、公開の方法は「自社ウェブサイトへの掲載」のほかに「会社案内やパンフレットへの掲載」「その他の方法」から選べます。ホームページがない会社は、会社案内に載せる方法などを検討してください。' },
  { q: '宣言すれば、取引先のセキュリティチェックは不要になりますか？', a: 'SECURITY ACTIONは自己宣言の制度で、IPAが対策の状況を認定するものではありません。取引先が独自のチェックシートや監査を求めている場合は、その内容に別に答えます。宣言の段階と基本方針は、説明の材料として使えます。' }
];
const heading = ac.h2.josys;
const paragraph = ac.p;
const subheading = ac.h3;
const link = 'text-svc-josys underline underline-offset-4';
const cell = 'p-4 border-t-2 border-[#111]/20';
const rowHead = `${cell} text-left font-bold text-sumi`;

const ArticleSecurityAction: React.FC = () => {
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
          <ArticleSummary service="josys">SECURITY ACTIONは、中小企業が情報セキュリティ対策に取り組むことを自ら宣言するIPAの制度で、認定や認証ではありません。一つ星は「情報セキュリティ6か条」への取り組み、二つ星は自社診断の実施と基本方針の公開が条件です。2026年4月からは申し込みにGビズIDが必須になりました。補助金の要件にもなるため、申請の予定から逆算し、GビズIDを早めに取っておきます。</ArticleSummary>
          <p className="text-[#30343F] leading-[2] mb-8">補助金の申請要件を読んでいて、「SECURITY ACTIONの宣言」という言葉に初めて出会った方も多いのではないでしょうか。IT担当者がいない会社でも、手順を知っていれば社内で進められる制度です。この記事では、一つ星と二つ星の違い、宣言までの5つの手順、二つ星の準備、補助金での使いどころ、宣言後にすることを、公式の情報をもとに整理します。</p>

          <ArticleToc service="josys" items={[{"id":"sec-1","label":"SECURITY ACTIONとは何か"},{"id":"sec-2","label":"一つ星と二つ星の違いと選び方"},{"id":"sec-3","label":"宣言までの5つの手順"},{"id":"sec-4","label":"二つ星の準備：自社診断と基本方針"},{"id":"sec-5","label":"補助金や取引での使いどころ"},{"id":"sec-6","label":"宣言したあとにすること"},{"id":"sec-7","label":"まとめ：GビズIDを先に取り、一つ星から始める"},{"id":"faq","label":"よくある質問"}]}/>
          <h2 id="sec-1" className={heading}>1. SECURITY ACTIONとは何か</h2>
          <p className={paragraph}>SECURITY ACTIONは、中小企業が自ら情報セキュリティ対策に取り組むことを宣言する制度です。IPA（情報処理推進機構）が運営しています（<a href="https://www.ipa.go.jp/security/security-action/sa/index.html" className={link} target="_blank" rel="noopener">IPA：SECURITY ACTIONとは？</a>）。段階は「一つ星」と「二つ星」の2つで、宣言すると段階に応じたロゴマークを使えます。</p>
          <p className={paragraph}>最初に押さえたいのは、これが認定や認証ではないことです。そのため「認定を受けました」「取得しました」と書くのは不適切で、「一つ星（二つ星）を宣言しました」が適切な表現とされています（<a href="https://www.ipa.go.jp/security/security-action/faq/index.html" className={link} target="_blank" rel="noopener">IPA：SECURITY ACTION制度について（よくある質問）</a>）。</p>
          <p className={paragraph}>対象は、中小企業、個人事業者、中小企業と同じくらいの規模の団体が中心です。NPO法人や医療法人なども含まれ、企業の規模に制限はありません。制度の基本的な性質は、次のとおりです。</p>
          <ul className="list-disc pl-6 text-[#30343F] leading-[2] space-y-2">
            <li>費用：ロゴマークは無料で使えます。申し込みに使うGビズIDも、利用料は無料とされています。</li>
            <li>有効期間：宣言そのものに有効期間はありません。</li>
            <li>報告：宣言したあとに、実施の報告を求められることはありません。</li>
            <li>公表：宣言した事業者の名前、都道府県、市区町村、業種、宣言の段階が、IPAのサイトで公表されます（個人事業主は代表者名と屋号など）。</li>
          </ul>

          <h2 id="sec-2" className={heading}>2. 一つ星と二つ星の違いと選び方</h2>
          <p className={paragraph}>違いは、宣言の前に済ませておくことの量です。一つ星は「これから対策に取り組みます」という宣言、二つ星は「自社の状況を確かめ、方針を定めて公開しました」という宣言です。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="一つ星と二つ星の違い（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[640px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>SECURITY ACTIONの一つ星と二つ星の違い</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">項目</th><th scope="col" className="p-4 text-left">一つ星</th><th scope="col" className="p-4 text-left">二つ星</th></tr></thead>
              <tbody>
                {[
                  ['宣言する内容', '「情報セキュリティ6か条」に取り組む', '自社の状況を把握し、基本方針を定めて外部に公開したうえで、対策に取り組む'],
                  ['申し込み前に必要なこと', '6か条を読み、自社で取り組む内容を確かめる', '「5分でできる！情報セキュリティ自社診断」の実施と、情報セキュリティ基本方針の策定・公開'],
                  ['向いている会社', '対策をこれから始める。どちらにするか迷っている', '6か条と同じくらいの対策はできている。補助金などで二つ星を求められている']
                ].map(([item, one, two]) => <tr key={item}><th scope="row" className={rowHead}>{item}</th><td className={cell}>{one}</td><td className={cell}>{two}</td></tr>)}
              </tbody>
            </table>
          </div>
          <h3 className={subheading}>一つ星で取り組む「情報セキュリティ6か条」</h3>
          <p className={paragraph}>6か条は、IPAの「中小企業の情報セキュリティ対策ガイドライン」にある基本の対策です。2026年3月公開の第4.0版で「バックアップを取ろう！」が加わり、それまでの5か条から6か条になりました（<a href="https://www.ipa.go.jp/security/guide/sme/about.html" className={link} target="_blank" rel="noopener">IPA：中小企業の情報セキュリティ対策ガイドライン</a>）。対策の例の要点は次のとおりです（<a href="https://www.ipa.go.jp/security/security-action/download/infosec6to-dos.pdf" className={link} target="_blank" rel="noopener">IPA：情報セキュリティ6か条（PDF）</a>）。</p>
          <ol className="list-decimal pl-6 text-[#30343F] leading-[2] space-y-2">
            <li><strong className="text-sumi">OSやソフトウェアは常に最新の状態にしよう！</strong>：Windows Updateなどを実行し、サポート期間内のOSや機器を使う</li>
            <li><strong className="text-sumi">ウイルス対策ソフトを導入しよう！</strong>：ウイルスを見分けるデータを自動で更新する</li>
            <li><strong className="text-sumi">パスワードを強化しよう！</strong>：10文字以上で複雑にし、使い回さない。可能なら多要素認証などを使う</li>
            <li><strong className="text-sumi">共有設定を見直そう！</strong>：クラウドやNAS（社内の共有ファイルを置く機器）の共有範囲を絞る</li>
            <li><strong className="text-sumi">バックアップを取ろう！</strong>：定期的にバックアップを取り、戻せるかを定期的に確かめる</li>
            <li><strong className="text-sumi">脅威や攻撃の手口を知ろう！</strong>：専門機関の注意喚起を確認し、社内で共有する</li>
          </ol>
          <p className={`${paragraph} mt-4`}>改訂前に宣言した会社も、宣言のやり直しは不要とされています。</p>
          <h3 className={subheading}>どちらにするか迷ったら</h3>
          <p className={paragraph}>IPAは、迷う場合は一つ星から始めるよう案内しています。6か条と同じくらいの対策ができている会社や、補助金で二つ星を求められている会社は、二つ星から始めます。なお、一つ星と二つ星を同時に申し込むことと、両方のロゴを同時に使うことはできません。</p>

          <h2 id="sec-3" className={heading}>3. 宣言までの5つの手順</h2>
          <p className={paragraph}>申し込みは、IPAの「SECURITY ACTION管理システム」から行います。2026年4月1日に申込方法が変わり、申し込みにはGビズIDプライムかGビズIDメンバーのアカウントが必須になりました（<a href="https://www.ipa.go.jp/security/security-action/entry/index.html" className={link} target="_blank" rel="noopener">IPA：自己宣言の申込方法</a>）。全体の流れと、IT担当者がいない会社での担当の例を表にまとめます。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="SECURITY ACTIONを宣言するまでの5つの手順（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[720px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>SECURITY ACTIONを宣言するまでの5つの手順</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">手順</th><th scope="col" className="p-4 text-left">すること</th><th scope="col" className="p-4 text-left">注意する点</th><th scope="col" className="p-4 text-left">担当の例</th></tr></thead>
              <tbody>
                {[
                  ['1. 目標を決める', '一つ星か二つ星かを決める', '補助金で使うなら、募集要領で求められる段階を確かめる', '経営者'],
                  ['2. GビズIDプライムを取る', 'オンラインか書類の郵送で申請する', 'オンラインは最短で即日、書類は不備がなければ最大1か月以内', '代表者'],
                  ['3. 自社診断をする（二つ星）', '25問に答えて採点する', '分からない設問は、機器や契約の資料を見て確かめる', '総務担当者と詳しい社員'],
                  ['4. 基本方針を公開する（二つ星）', 'サンプルを自社向けに書き換え、ホームページなどに載せる', '個人情報保護方針の公開では代わりにならない', '経営者が決め、総務担当者が掲載'],
                  ['5. 申し込む', '管理システムにGビズIDでログインし、フォームに入力する', '完了メールと自己宣言IDを保管する', '総務担当者']
                ].map(([step, todo, note, who]) => <tr key={step}><th scope="row" className={rowHead}>{step}</th><td className={cell}>{todo}</td><td className={cell}>{note}</td><td className={cell}>{who}</td></tr>)}
              </tbody>
            </table>
          </div>
          <h3 className={subheading}>GビズIDプライムは早めに取る</h3>
          <p className={paragraph}>GビズIDは、行政の手続きで使う共通のアカウントです。法人と個人事業主は「GビズIDプライム」を取ります（介護施設は施設ごとにGビズIDメンバーを作ります）。</p>
          <p className={paragraph}>申請は、マイナンバーカードとスマートフォンを使うオンライン申請か、印鑑証明書（発行から3か月以内の原本）を送る書類申請です。発行までの目安は、オンラインなら最短で即日、書類なら不備がなければ最大1か月以内とされています（<a href="https://gbiz-id.go.jp/top/faq/faq.html" className={link} target="_blank" rel="noopener">GビズID：よくある質問</a>）。補助金の締め切りに間に合わせるには、ここをいちばん早く始めます。</p>
          <h3 className={subheading}>申し込みフォームの流れ</h3>
          <p className={paragraph}>フォームでは、規約への同意、事業者の情報、取り組み内容を順に入力します。完了すると、自己宣言IDとロゴの使い方が書かれたメールが届きます。メールが届かなくても、管理システムのマイページに自己宣言IDが出ていれば完了しています。</p>
          <p className={paragraph}>GビズIDの取得からロゴを使うまでは最短1日ですが、メンテナンスで使えない期間もあります。</p>

          <h2 id="sec-4" className={heading}>4. 二つ星の準備：自社診断と基本方針</h2>
          <p className={paragraph}>二つ星では、申し込みの前に2つの準備が必要です。「5分でできる！情報セキュリティ自社診断」で自社の状況を確かめることと、情報セキュリティ基本方針を定めて外部に公開することです（<a href="https://www.ipa.go.jp/security/security-action/twostar/" className={link} target="_blank" rel="noopener">IPA：SECURITY ACTION 二つ星</a>）。</p>
          <h3 className={subheading}>自社診断は25問に答えて採点する</h3>
          <p className={paragraph}>自社診断は、25問の質問に答える形式です。「基本的対策」が6問、「従業員としての対策」が11問、「組織としての対策」が8問に分かれています。答えは「実施している」が4点、「一部実施している」が2点、「実施していない」が0点、「わからない」がマイナス1点で、100点満点です（<a href="https://www.ipa.go.jp/security/guide/sme/ug65p90000019cbk-att/sme_guideline_v4.0_app_3.pdf" className={link} target="_blank" rel="noopener">IPA：5分でできる！情報セキュリティ自社診断（PDF）</a>）。Excel版もあります。</p>
          <p className={paragraph}>二つ星の申し込みでは、点数に下限はありません。弱いところを知るための診断なので、正直に答えます。</p>
          <p className={paragraph}>IT担当者がいない会社では、機器やネットワークの設問で「わからない」を選ぶことが多くなりがちです。次のような設問は、聞く相手と確かめる場所を決めておくと答えやすくなります。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="「わからない」になりやすい設問と確かめ方（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[680px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>「わからない」になりやすい設問と確かめ方</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">設問の内容</th><th scope="col" className="p-4 text-left">確かめる場所</th><th scope="col" className="p-4 text-left">聞く相手の例</th></tr></thead>
              <tbody>
                {[
                  ['No.1 OSやソフトウェアを最新にしているか', '各パソコンの更新の設定と、サポート期間', 'パソコンを用意した販売店やリース会社'],
                  ['No.5 定期的にバックアップを取っているか', 'NASやクラウドのバックアップの設定と、戻したことがあるか', 'NASを設置した業者'],
                  ['No.10 無線LANに適切な暗号化を設定しているか', 'Wi-Fiの機器の管理画面（WPA3などの暗号化方式）', 'Wi-Fiの機器を設置した業者'],
                  ['No.18 内部ネットワークを守る対策をしているか', 'ルーターのファイアウォールの設定、ファームウェアの更新、初期パスワードの変更', '回線業者、ルーターを設置した業者'],
                  ['No.24 事故に備えた体制や手順があるか', '事故が起きたときの連絡先と、相談できる業者の一覧', '経営者、取引のあるIT業者']
                ].map(([q, where, who]) => <tr key={q}><th scope="row" className={rowHead}>{q}</th><td className={cell}>{where}</td><td className={cell}>{who}</td></tr>)}
              </tbody>
            </table>
          </div>
          <h3 className={subheading}>基本方針はサンプルを書き換えて作る</h3>
          <p className={paragraph}>情報セキュリティ基本方針は、会社として情報をどう守るかを示す文書です。ガイドラインの付録2にある1ページのサンプル（Word形式）を、自社の事情に合わせて書き換えれば作れます。</p>
          <p className={paragraph}>公開の方法は、申し込みのときに「自社ウェブサイトへの掲載」「会社案内やパンフレットへの掲載」「その他の方法」から選びます。個人情報保護方針（プライバシーポリシー）の公開だけでは、基本方針の公開にあたらない点に注意します。</p>
          <p className={paragraph}>ホームページに載せるなら、基本方針のページを作り、ページ下部のメニューからリンクします。更新を制作会社に頼んでいる場合は、掲載までの日数も見込みます。</p>

          <h2 id="sec-5" className={heading}>5. 補助金や取引での使いどころ</h2>
          <h3 className={subheading}>補助金の申請要件や加点の対象になる</h3>
          <p className={paragraph}>IPAは、SECURITY ACTIONを申請の要件や加点の要件にしている補助金などの一覧を公開しています（<a href="https://www.ipa.go.jp/security/security-action/requirement/requirement.html" className={link} target="_blank" rel="noopener">IPA：SECURITY ACTIONを申請・加点要件としている補助金・助成金等の一覧</a>）。2026年11月に確認した時点では、次のようなものが載っていました。</p>
          <ul className="list-disc pl-6 text-[#30343F] leading-[2] space-y-2">
            <li>デジタル化・AI導入補助金（旧：IT導入補助金）：一つ星・二つ星</li>
            <li>DX認定制度：二つ星（中小企業と個人事業主は、セキュリティ監査の要件を二つ星で代えられるとの注記）</li>
            <li>都道府県や市区町村、商工会議所の補助金：制度ごとに一つ星か二つ星</li>
          </ul>
          <p className={`${paragraph} mt-4`}>一覧はリアルタイムの更新ではないとされ、終わった制度も載っています。申請する補助金の募集要領で、どの段階の宣言がいつまでに必要かを確かめてください。完了メールと自己宣言IDは、すぐに出せる場所に保管します。</p>
          <h3 className={subheading}>取引先への説明やロゴの表示に使う</h3>
          <p className={paragraph}>ロゴは管理システムのマイページからダウンロードし、一緒に届く使用ガイドラインに従って使います。ホームページでは「認定」「取得」ではなく「宣言しました」と書きます。</p>
          <p className={paragraph}>取引先に対策を聞かれたときも、説明の出発点になります。ただし、宣言は対策の水準を保証するものではありません。</p>

          <h2 id="sec-6" className={heading}>6. 宣言したあとにすること</h2>
          <p className={paragraph}>宣言は「取り組みます」という約束です。IPAは、二つ星の事業者に、年に1回など定期的な自社診断を期待するとしています。点数が低かった項目から、自社診断の資料の解説編を参考に対策を進めます。</p>
          <p className={paragraph}>手続きの面では、GビズIDに発行日から2年3か月の有効期間があり、更新が必要です。GビズIDのメールアドレスを変えた場合は、自己宣言の申し込みをやり直す必要があるとされています。担当者が替わるときは、これらも引き継ぎます（<a href="/articles/it-handover-when-staff-leaves" className={link}>ITに詳しい社員が辞めるときの引き継ぎチェックリスト</a>）。</p>
          <div className={ac.box}>
            <p className={ac.boxTitle}>宣言のあとに確かめるリスト</p>
            <ul className="space-y-2 text-[#30343F] leading-[2]">
              {[
                '完了メールと自己宣言IDを、会社で共有できる場所に保管した',
                '6か条のうち、まだできていない対策の担当と期限を決めた',
                '自社診断で点数が低かった項目を、次に取り組む順に並べた',
                '年に1回、自社診断をやり直す時期を予定表に入れた',
                'GビズIDの有効期限を予定表に入れた',
                'ホームページなどの表記が「宣言しました」になっている'
              ].map((item) => <li key={item} className="flex gap-3"><span aria-hidden="true" className={ac.check} />{item}</li>)}
            </ul>
          </div>
          <div className={ac.promo}>
            <img src={promoHeroSrc} alt="" className={ac.promoHero} loading="lazy" />
            <span aria-hidden="true" className={ac.promoLabel}>ARCLE TIP!</span>
            <p className={ac.promoTitle}>宣言のあとの対策を一緒に進めたい方へ</p>
            <p className={paragraph}>Arcleの情シス代行では、セキュリティ・資産管理として、アカウント・ライセンスの棚卸し、多要素認証など基本対策の導入、社内ルールづくりの支援に対応しています。ライトプランは月額3万円〜（税抜）で、訪問でのサポートにも対応しています。</p>
            <a href={service.href} className="inline-flex items-center gap-2 text-svc-josys font-bold hover:underline underline-offset-4">情シス代行の対応内容を確認する<ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
          </div>

          <h2 id="sec-7" className={heading}>まとめ：GビズIDを先に取り、一つ星から始める</h2>
          <p className={paragraph}>SECURITY ACTIONは、情報セキュリティ対策に取り組むことを自ら宣言するIPAの制度で、認定や認証ではありません。一つ星は情報セキュリティ6か条への取り組み、二つ星は自社診断と基本方針の公開が条件です。2026年4月からは申し込みにGビズIDが必須なので、補助金の予定があるなら、まずGビズIDプライムの申請から始めてください。宣言のあとは、自社診断で分かった弱いところから対策を進めます。</p>

          <section className="mt-14">
            <h2 id="faq" className={heading}>よくある質問</h2>
            <div className={ac.faq}>
              {faqs.map((faq) => <div key={faq.q}><h3 className={ac.faqQ}>{faq.q}</h3><p>{faq.a}</p></div>)}
            </div>
          </section>
          <ArticleSources service="josys" items={[
            { label: "IPA「SECURITY ACTIONとは？」", url: "https://www.ipa.go.jp/security/security-action/sa/index.html" },
            { label: "IPA「自己宣言の申込方法」", url: "https://www.ipa.go.jp/security/security-action/entry/index.html" },
            { label: "IPA「SECURITY ACTION 二つ星」", url: "https://www.ipa.go.jp/security/security-action/twostar/" },
            { label: "IPA「SECURITY ACTION制度について（よくある質問）」", url: "https://www.ipa.go.jp/security/security-action/faq/index.html" },
            { label: "IPA「SECURITY ACTIONを申請・加点要件としている補助金・助成金等の一覧」", url: "https://www.ipa.go.jp/security/security-action/requirement/requirement.html" },
            { label: "IPA「情報セキュリティ6か条」（PDF）", url: "https://www.ipa.go.jp/security/security-action/download/infosec6to-dos.pdf" },
            { label: "IPA「中小企業の情報セキュリティ対策ガイドライン」", url: "https://www.ipa.go.jp/security/guide/sme/about.html" },
            { label: "IPA「5分でできる！情報セキュリティ自社診断」（PDF）", url: "https://www.ipa.go.jp/security/guide/sme/ug65p90000019cbk-att/sme_guideline_v4.0_app_3.pdf" },
            { label: "GビズID「よくある質問」", url: "https://gbiz-id.go.jp/top/faq/faq.html" }
          ]}/>
          <ArticleWorks service="josys"/>
    <section className={ac.related}>
            <h2 className={ac.h2Flat.josys}>関連記事</h2>
            <div className="space-y-3">
              <a href="/articles/sme-password-management-mfa" className={ac.relatedLink}>中小企業のパスワード管理と多要素認証の始め方</a>
              <a href="/articles/it-handover-when-staff-leaves" className={ac.relatedLink}>ITに詳しい社員が辞めるときの引き継ぎチェックリスト</a>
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

export default ArticleSecurityAction;
