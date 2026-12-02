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

const title = 'Googleビジネスプロフィールのオーナー変更｜業者から取り戻す5つの手順';
// 画面の見出しには地域名を出さない（地域名はtitleとmetaだけ）
const pageTitle = 'Googleビジネスプロフィールのオーナー権限を取り戻す方法';
const description = '愛知・東海の中小企業向けに、前の制作会社や集客業者が持ったままのGoogleビジネスプロフィールのオーナー権限を取り戻す方法を解説します。オーナーと管理者の違い、今の状態の確かめ方、業者に頼む5つの手順、連絡が取れないときのリクエストまでまとめました。';
const canonical = 'https://www.arcle.net/articles/google-business-profile-owner-transfer';
const published = '2026-12-03';
const modified = '2026-12-03';
const faqs = [
  { q: 'Googleビジネスプロフィールを使うのにお金はかかりますか？', a: 'Googleのヘルプでは、プロフィールの追加と申請は無料と案内されています。業者に払っていた費用は、投稿や写真の更新などの作業の代金です。権限を取り戻しても、プロフィールそのものの利用料が新たにかかるわけではありません。' },
  { q: '業者との契約を続けたまま、オーナー権限だけ自社に移せますか？', a: '移せます。メインのオーナーを自社にし、業者は「管理者」として残せば、業者は投稿や写真の更新を続けられます。管理者はユーザーの追加・削除とプロフィールの削除ができないため、自社の判断なしに消される心配が減ります。' },
  { q: '新しくプロフィールを作り直したほうが早くないですか？', a: 'おすすめしません。Googleのヘルプも、クチコミなどの情報を残すために、メインのオーナー権限を新しいオーナーへ譲るよう案内しています。作り直すと、今のプロフィールに付いたクチコミや写真から切り離されます。まずは今のプロフィールの権限を移しましょう。' },
  { q: 'オーナー権限のリクエストを断られたら、もう取り戻せませんか？', a: 'Googleのヘルプでは、断られた場合でも、決定の再審査を請求できると案内されています。手続きの細かい流れは変わることがあるため、断られたときのメールと最新のヘルプを確かめて進めてください。' }
];
const heading = ac.h2.web;
const paragraph = ac.p;
const subheading = ac.h3;
const link = 'text-svc-web underline underline-offset-4';
const cell = 'p-4 border-t-2 border-[#111]/20';
const rowHead = `${cell} text-left font-bold text-sumi`;

const ArticleGoogleBusinessProfileOwner: React.FC = () => {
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
          <ArticleSummary service="web">Googleビジネスプロフィールを前の業者が持ったままなら、作り直さずに、今のプロフィールのオーナー権限を自社に移します。まず自社のGoogleアカウントを決めて業者にオーナーとして招待してもらい、7日ほどあけてメインのオーナーを譲ってもらいます。業者と連絡が取れないときは、Googleの画面からオーナー権限をリクエストします。取り戻したら、オーナーを2人にし、業者は管理者に下げておきます。</ArticleSummary>
          <p className="text-[#30343F] leading-[2] mb-8">Googleで社名を調べたときに、地図と一緒に出てくる会社の情報が「Googleビジネスプロフィール」です。営業時間を直そうとしたら、前にホームページを作った業者や、集客の契約をしていた業者のアカウントでしか触れなかった、ということがあります。IT担当者がいない会社でも進められるよう、権限の種類、今の状態の確かめ方、業者に頼む5つの手順、連絡が取れないときの方法を順に整理します。</p>

          <ArticleToc service="web" items={[{"id":"sec-1","label":"オーナー・メインのオーナー・管理者の違い"},{"id":"sec-2","label":"まず今の状態を確かめる"},{"id":"sec-3","label":"前の業者から権限を取り戻す5つの手順"},{"id":"sec-4","label":"業者と連絡が取れない・応じてもらえないとき"},{"id":"sec-5","label":"辞めた社員の個人アカウントで作っていたとき"},{"id":"sec-6","label":"取り戻したあとに決めておくこと"},{"id":"sec-7","label":"まとめ：作り直さず、今のプロフィールを自社に移す"},{"id":"faq","label":"よくある質問"}]}/>
          <h2 id="sec-1" className={heading}>1. オーナー・メインのオーナー・管理者の違い</h2>
          <p className={paragraph}>Googleビジネスプロフィールには、管理する人の役割が2種類あります。「オーナー」と「管理者」です。オーナーは何人でも置けますが、そのうち1人だけが「メインのオーナー」になります（<a href="https://support.google.com/business/answer/3403100?hl=ja" className={link} target="_blank" rel="noopener">Google ビジネス プロフィール ヘルプ：オーナーと管理者を管理する</a>）。</p>
          <p className={paragraph}>オーナーと管理者は、営業時間や写真の変更、投稿、クチコミへの返信など、ほとんど同じ作業ができます。違うのは、ユーザーの追加・削除と、プロフィールの削除です。この2つはオーナーにしかできません。つまり、業者だけがオーナーだと、自社の担当者を追加することも、業者を外すことも、業者の協力なしにはできない状態になります。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="役割ごとにできること（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[600px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>役割ごとにできること</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">できること</th><th scope="col" className="p-4 text-left">メインのオーナー</th><th scope="col" className="p-4 text-left">オーナー</th><th scope="col" className="p-4 text-left">管理者</th></tr></thead>
              <tbody>
                {[
                  ['営業時間・写真・投稿の更新、クチコミへの返信', 'できる', 'できる', 'できる'],
                  ['ユーザーの追加・削除', 'できる', 'できる', 'できない'],
                  ['プロフィールの削除', 'できる', 'できる', 'できない'],
                  ['自分を外す（管理をやめる）', '譲ってからでないとできない', 'できる', 'できる']
                ].map(([label, main, owner, manager]) => <tr key={label}><th scope="row" className={rowHead}>{label}</th><td className={cell}>{main}</td><td className={cell}>{owner}</td><td className={cell}>{manager}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>目指す形は、メインのオーナーが自社で、業者は必要なら管理者として残す状態です。これなら業者に更新を頼み続けても、契約をやめるときに自社の判断で外せます。</p>

          <h2 id="sec-2" className={heading}>2. まず今の状態を確かめる</h2>
          <p className={paragraph}>業者に連絡する前に、自社がどこまで触れるのかを確かめます。社内で使っているGoogleアカウントでbusiness.google.comを開き、自社のプロフィールが出てくるかを見てください。出てきたら、メニューの「ビジネス プロフィールの設定」→「ユーザーとアクセス権」で、自分の役割と、ほかに誰が登録されているかが分かります。</p>
          <p className={paragraph}>プロフィールが出てこない場合は、Googleマップで社名を検索します。「このビジネスのオーナーですか？」のような表示が出なければ、すでに誰かがオーナー確認を済ませている可能性が高いです。その誰かが、前の業者なのか、辞めた社員なのかを、契約書やメールの記録から探します。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="今の状態ごとにやること（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[600px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>今の状態ごとにやること</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">今の状態</th><th scope="col" className="p-4 text-left">やること</th><th scope="col" className="p-4 text-left">この記事の見出し</th></tr></thead>
              <tbody>
                {[
                  ['自社はオーナーだが、メインのオーナーは業者', 'メインのオーナーを譲ってもらう', '3の手順4から'],
                  ['自社は管理者だけ、またはまったく触れない', '業者にオーナーとして招待してもらう', '3の手順1から'],
                  ['業者と連絡が取れない、断られた', 'Googleの画面からオーナー権限をリクエストする', '4'],
                  ['辞めた社員の個人アカウントがオーナー', '本人に頼むか、アカウントの扱いを確かめる', '5'],
                  ['誰もオーナー確認をしていない', '自社でオーナー確認をする', '4の最後']
                ].map(([state, todo, where]) => <tr key={state}><th scope="row" className={rowHead}>{state}</th><td className={cell}>{todo}</td><td className={cell}>{where}</td></tr>)}
              </tbody>
            </table>
          </div>

          <h2 id="sec-3" className={heading}>3. 前の業者から権限を取り戻す5つの手順</h2>
          <p className={paragraph}>業者と連絡が取れるなら、業者に操作してもらうのがいちばん確実です。メインのオーナーを譲れるのは、今のメインのオーナーだけだからです（<a href="https://support.google.com/business/answer/3415281?hl=ja" className={link} target="_blank" rel="noopener">Google ビジネス プロフィール ヘルプ：メインのオーナー権限を譲渡する</a>）。画面の名前は変わることがあるので、迷ったら公式ヘルプで確かめてください。</p>

          <h3 className={subheading}>手順1：オーナーにする自社のGoogleアカウントを決める</h3>
          <p className={paragraph}>最初に、どのGoogleアカウントをオーナーにするかを決めます。担当者が個人で作ったGmailにすると、その人が辞めたときに同じ問題が起きます。会社で管理しているGoogleアカウント（Google Workspaceを使っているなら、その会社のアカウント）を選び、パスワードと2段階認証の管理者を決めておきます。</p>
          <p className={paragraph}>オーナーは2人にしておくと安心です。たとえば代表者と総務の担当者のアカウントです。どちらかが使えなくなっても、もう1人が残りの作業を進められます。なお、Googleグループ（複数人で使うメールの宛先）は、オーナーや管理者として追加できません。</p>

          <h3 className={subheading}>手順2：業者に依頼の連絡をする</h3>
          <p className={paragraph}>依頼は電話だけでなく、メールで残します。相手が何をすればよいかを具体的に書くと、やり取りが少なく済みます。次の項目を入れてください。</p>
          <ul className="list-disc pl-6 text-[#30343F] leading-[2] space-y-2">
            <li>対象のプロフィール：社名と住所（同じ業者が複数の店舗を持っていることがあるため）</li>
            <li>招待してほしいアカウント：手順1で決めたメールアドレス（2つ）</li>
            <li>役割：「オーナー」で招待してほしいこと</li>
            <li>その後の予定：7日ほどあとに、メインのオーナーを自社に譲ってほしいこと</li>
            <li>業者の扱い：契約を続けるなら管理者に下げる、終えるなら外れてほしいこと</li>
            <li>削除しないこと：契約が終わっても、プロフィールは削除しないでほしいこと</li>
          </ul>
          <p className={`${paragraph} mt-4`}>最後の項目は大切です。プロフィールの削除はオーナーならできるので、契約の終了と同時に消されないよう、一言書いておきます。</p>

          <h3 className={subheading}>手順3：オーナーとしての招待を受ける</h3>
          <p className={paragraph}>業者が「ユーザーとアクセス権」から自社のメールアドレスを入れ、アクセスで「オーナー」を選んで「招待」すると、招待のメールが届きます。受け取ったアカウントで承諾すると、すぐにオーナーとして使えるようになります。承諾する前は、相手の画面に「保留中」と表示されます。届かないときは、迷惑メールフォルダーと、招待先のアドレスに誤りがないかを確かめます。</p>

          <h3 className={subheading}>手順4：7日ほどあけてメインのオーナーを譲ってもらう</h3>
          <p className={paragraph}>新しく追加されたオーナーや管理者は、7日ほどたつまで一部の操作ができません。プロフィールの削除と復元、ほかのオーナーや管理者の削除、メインのオーナーの変更が、この期間はエラーになることがあります。招待を受けた日から1週間ほどあけて、業者にメインのオーナーの譲渡を頼むと進めやすくなります。</p>
          <p className={paragraph}>譲渡は、業者が「ユーザーとアクセス権」で自社のアカウントを選び、「アクセス」の横の編集から「メインのオーナー」を選んで「保存」する操作です。終わったら、自社の画面で役割が「メインのオーナー」になっているかを確かめます。</p>

          <h3 className={subheading}>手順5：業者を管理者に下げるか、外す</h3>
          <p className={paragraph}>自社がメインのオーナーになったら、業者の役割を決めます。更新を頼み続けるなら、業者を選んで役割を「管理者」に変えます。契約を終えるなら「ユーザーを削除」で外すか、業者自身に「管理をやめる」を選んでもらいます。外された人にはメールで知らされます。業者が過去に書いた投稿やクチコミへの返信は、外したあともプロフィールに残ります。</p>
          <p className={paragraph}>最後に、ユーザーの一覧に知らない人が残っていないかを見ます。以前の担当者の個人アカウントや、さらに前の業者が残っていることもあります。</p>
          <div className={ac.promo}>
            <img src={promoHeroSrc} alt="" className={ac.promoHero} loading="lazy" />
            <span aria-hidden="true" className={ac.promoLabel}>ARCLE TIP!</span>
            <p className={ac.promoTitle}>ホームページの管理も見直したい方へ</p>
            <p className={paragraph}>Googleビジネスプロフィールと同じように、ホームページのドメインやサーバーも前の業者の名義のまま、ということがあります。Arcleの月額制ホームページ制作では、ドメイン1つの取得・更新・管理、独自ドメインのメール、地図の埋め込みやSNSへのリンクまでまとめて対応します。公開後の文章や写真の差し替えも月額の範囲でお手伝いします。</p>
            <a href={service.href} className="inline-flex items-center gap-2 text-svc-web font-bold hover:underline underline-offset-4">Web制作の対応内容を確認する<ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
          </div>

          <h2 id="sec-4" className={heading}>4. 業者と連絡が取れない・応じてもらえないとき</h2>
          <p className={paragraph}>業者が廃業していたり、返事がなかったりする場合は、Googleの画面から「オーナー権限のリクエスト」を送ります。今のオーナーに、権限を渡すよう求める手続きです（<a href="https://support.google.com/business/answer/4566671?hl=ja" className={link} target="_blank" rel="noopener">Google ビジネス プロフィール ヘルプ：オーナー権限をリクエストする</a>）。</p>
          <ol className="list-decimal pl-6 text-[#30343F] leading-[2] space-y-3">
            <li><strong className="text-sumi">プロフィールを探す：</strong>手順1で決めたアカウントでbusiness.google.com/addを開き、社名と住所を入れて、一覧から自社を選びます。</li>
            <li><strong className="text-sumi">リクエストを送る：</strong>「他のユーザーが管理している可能性があります」という表示が出たら、「アクセス権限をリクエスト」を選び、フォームに記入して「送信」します。</li>
            <li><strong className="text-sumi">返事を待つ：</strong>自社には確認のメールが届き、今のオーナーにもメールで知らされます。今のオーナーは3日以内に返事をすることになっています。</li>
            <li><strong className="text-sumi">結果に応じて進める：</strong>承認されれば、自社で管理できるようになります。3日たっても返事がない場合は、確認のメールの「リクエストを表示」から、自社でオーナー確認ができることがあります。</li>
          </ol>
          <p className={`${paragraph} mt-4`}>断られた場合も、決定の再審査を請求できると案内されています。また、お店や事務所に客が来ない「非店舗型」の事業（出張の工事や訪問サービスなど）は、手順が異なり、Googleのサポートのフォームから「リスティングのオーナー権限を譲渡する」を選んで問い合わせます。返事がない場合でも、自社でオーナー確認できるとは限りません。</p>
          <p className={paragraph}>オーナー確認は、その会社を管理する立場にあることをGoogleに示す手続きで、方法は画面の案内に従って選びます。誰もオーナー確認をしていないプロフィールなら、Googleマップで自社を選び、「ビジネス オーナーですか？」から「管理を開始」で始められます（<a href="https://support.google.com/business/answer/2911778?hl=ja" className={link} target="_blank" rel="noopener">Google ビジネス プロフィール ヘルプ：ビジネス プロフィールを追加またはオーナー確認する</a>）。</p>

          <h2 id="sec-5" className={heading}>5. 辞めた社員の個人アカウントで作っていたとき</h2>
          <p className={paragraph}>業者ではなく、以前の社員が自分のGmailでプロフィールを作っていた、ということもあります。この場合も、まずは本人に連絡し、手順2〜5と同じように自社のアカウントへ移してもらうのが近道です。操作は相手の画面で行うものなので、やってほしいことを箇条書きにして送ると伝わりやすくなります。</p>
          <p className={paragraph}>本人と連絡が取れないときは、そのアカウントが誰のものかで分かれます。会社のGoogle Workspaceのアカウントなら、Googleのヘルプは会社の管理者に連絡するよう案内しています（<a href="https://support.google.com/accounts/answer/7682439?hl=ja" className={link} target="_blank" rel="noopener">Google アカウント ヘルプ：Google アカウントや Gmail を復元する方法</a>）。個人のGmailは本人のものなので、会社が勝手にログインしてはいけません。この場合は、4のオーナー権限のリクエストに進みます。</p>
          <p className={paragraph}>退職のときにこうしたアカウントの引き継ぎ漏れを防ぐには、退職前に「会社の仕事で使っていたサービスの一覧」を出してもらうのが効果的です。Googleビジネスプロフィールは、その一覧に入れ忘れやすいものの1つです。</p>

          <h2 id="sec-6" className={heading}>6. 取り戻したあとに決めておくこと</h2>
          <p className={paragraph}>権限が戻ったら、同じことを繰り返さないよう、社内の決めごとを作っておきます。次のチェックリストを、業者と契約するときにも使ってください。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="取り戻したあとのチェックリスト（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[600px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>取り戻したあとのチェックリスト</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">確かめること</th><th scope="col" className="p-4 text-left">目安</th></tr></thead>
              <tbody>
                {[
                  ['メインのオーナー', '会社で管理しているアカウントになっている'],
                  ['オーナーの人数', '社内の2人がオーナーになっている'],
                  ['業者の役割', '管理者になっている（契約を終えたなら一覧にいない）'],
                  ['登録内容', '電話番号・ウェブサイト・営業時間が自社のものになっている'],
                  ['記録', 'どのアカウントがオーナーかを、社内の台帳に書いている'],
                  ['業者との契約', 'メインのオーナーは自社、契約終了時は削除しないことを書面に残している']
                ].map(([item, ok]) => <tr key={item}><th scope="row" className={rowHead}>{item}</th><td className={cell}>{ok}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>登録内容は特に見ておきます。前の業者の電話番号や、業者が用意したページのURLが登録されたままだと、問い合わせが業者側に流れることがあります。営業時間や写真も、年末年始や移転の前に見直す習慣をつけると、古い情報が出続けるのを防げます。</p>
          <p className={paragraph}>新しい業者に更新を頼む場合も、オーナーとして招待するのではなく、管理者として招待します。管理者でも投稿や写真の更新はできるので、業者の作業に困ることはありません。</p>

          <h2 id="sec-7" className={heading}>まとめ：作り直さず、今のプロフィールを自社に移す</h2>
          <p className={paragraph}>Googleビジネスプロフィールの権限が前の業者にあるときは、新しく作り直さず、今のプロフィールを自社に移します。自社のアカウントを決めてオーナーとして招待してもらい、7日ほどあけてメインのオーナーを譲ってもらい、業者は管理者に下げるか外します。連絡が取れないときは、Googleの画面からオーナー権限をリクエストします。まずはbusiness.google.comを開き、自社が今どの役割なのかを確かめるところから始めてください。</p>

          <section className="mt-14">
            <h2 id="faq" className={heading}>よくある質問</h2>
            <div className={ac.faq}>
              {faqs.map((faq) => <div key={faq.q}><h3 className={ac.faqQ}>{faq.q}</h3><p>{faq.a}</p></div>)}
            </div>
          </section>
          <ArticleSources service="web" items={[
            { label: 'Google ビジネス プロフィール ヘルプ「ビジネス プロフィールのオーナーと管理者を管理する」', url: 'https://support.google.com/business/answer/3403100?hl=ja' },
            { label: 'Google ビジネス プロフィール ヘルプ「ビジネス プロフィールのメインのオーナー権限を譲渡する」', url: 'https://support.google.com/business/answer/3415281?hl=ja' },
            { label: 'Google ビジネス プロフィール ヘルプ「ビジネス プロフィールのオーナー権限をリクエストする」', url: 'https://support.google.com/business/answer/4566671?hl=ja' },
            { label: 'Google ビジネス プロフィール ヘルプ「Google ビジネス プロフィールを追加またはオーナー確認する」', url: 'https://support.google.com/business/answer/2911778?hl=ja' },
            { label: 'Google アカウント ヘルプ「Google アカウントや Gmail を復元する方法」', url: 'https://support.google.com/accounts/answer/7682439?hl=ja' }
          ]}/>
          <ArticleWorks service="web"/>
    <section className={ac.related}>
            <h2 className={ac.h2Flat.web}>関連記事</h2>
            <div className="space-y-3">
              <a href="/articles/website-company-guide-aichi-tokai" className={ac.relatedLink}>中小企業向け ホームページ制作会社の選び方</a>
              <a href="/articles/monthly-vs-one-time-website" className={ac.relatedLink}>ホームページは月額制と買い切りのどちらがいい？</a>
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

export default ArticleGoogleBusinessProfileOwner;
