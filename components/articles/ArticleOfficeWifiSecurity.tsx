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

const title = '社内Wi-Fiのセキュリティ設定｜少人数の会社で見直す7つの項目';
// 画面の見出しには地域名を出さない（地域名はtitleとmetaだけ）
const pageTitle = '社内Wi-Fiのセキュリティ設定（少人数の会社向け）';
const description = '愛知・東海の中小企業向けに、社内Wi-Fiのセキュリティ設定を解説します。暗号化方式、Wi-Fiと管理画面のパスワード、ファームウェア、サポート期限、使っていない機能、来客用Wi-Fiの分け方の7項目の点検表と、退職者が出たときの見直しをまとめました。';
const canonical = 'https://www.arcle.net/articles/office-wifi-security';
const published = '2026-12-14';
const modified = '2026-12-14';
const faqs = [
  { q: '来客にWi-Fiを使わせるのは、やめたほうがよいですか？', a: 'やめる必要はありません。業務用とは分けた来客用のネットワークを用意し、そこにだけつないでもらえば、来客の端末から社内のパソコンや複合機に届かないようにできます。業務用のWi-Fiのパスワードを来客に教えることは避けてください。' },
  { q: 'Wi-Fiのパスワードは、定期的に変えたほうがよいですか？', a: '退職者が出たとき、パスワードを知っている社外の人が増えたとき、どこかに書き出して広まったおそれがあるときには変えます。変えるとすべての機器でつなぎ直しが要るため、無理に短い間隔で変えるより、知っている人を少なく保つことを優先するのが現実的です。' },
  { q: 'ルーターは回線の会社から借りています。自分たちで設定を変えてよいですか？', a: '借りている機器の扱いは契約によって違うため、まず契約先に、管理画面のパスワードの変更やファームウェアの更新をどちらが行うのかを確かめてください。自分たちで変えてよい場合も、変更前の設定を控えておくと、トラブルのときに戻せます。' },
  { q: '社員が10人以下でも、法人向けのWi-Fi機器は必要ですか？', a: '人数だけでは決まりません。7章に挙げた事情があれば検討する価値があります。家庭用の機器でも、7つの項目を満たしていれば最低限の守りはできます。' }
];
const heading = ac.h2.josys;
const paragraph = ac.p;
const subheading = ac.h3;
const link = 'text-svc-josys underline underline-offset-4';
const cell = 'p-4 border-t-2 border-[#111]/20';
const rowHead = `${cell} text-left font-bold text-sumi`;
const soumuProvider = 'https://www.soumu.go.jp/main_content/000990289.pdf';
const soumuHome = 'https://www.soumu.go.jp/main_content/000989912.pdf';

const ArticleOfficeWifiSecurity: React.FC = () => {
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
          <ArticleSummary service="josys">社内Wi-Fiは、暗号化方式をWPA2（AES）かWPA3にし、Wi-Fiと管理画面のパスワードを初期値から変え、ファームウェアの更新とサポート期限を確かめるのが基本です。使っていないVPNやUPnPなどの機能は止め、来客や私物のスマホは業務用と分けたネットワークにつなぎます。退職者が出たらWi-Fiのパスワードを変え、年に1回は7つの項目を点検します。</ArticleSummary>
          <p className="text-[#30343F] leading-[2] mb-8">「事務所のWi-Fiは、開業のときに業者が付けたまま」「パスワードは壁に貼ってあって、来客にも同じものを教えている」。IT担当者がいない会社では、こうした状態がよくあります。設定が古いままだと、社外の人に通信を見られたり、社内のパソコンや複合機に入り込まれたりするおそれがあります。この記事では、社内Wi-Fiで見直す7つの項目と、来客用Wi-Fiの分け方、退職者が出たときの対応を、総務省の資料をもとに整理します。</p>

          <ArticleToc service="josys" items={[{"id":"sec-1","label":"社内Wi-Fiで起きやすいこと：設定を見直す理由"},{"id":"sec-2","label":"まず確かめる7つの項目（点検表）"},{"id":"sec-3","label":"暗号化とパスワードを見直す（項目1〜3）"},{"id":"sec-4","label":"ルーターの更新と使っていない機能を見直す（項目4〜6）"},{"id":"sec-5","label":"来客用・私物スマホ用のWi-Fiを分ける（項目7）"},{"id":"sec-6","label":"退職者が出たときと、年1回の見直し"},{"id":"sec-7","label":"家庭用のルーターで足りるかの目安"},{"id":"sec-8","label":"まとめ：7つの項目を確かめ、来客用を分ける"},{"id":"faq","label":"よくある質問"}]}/>

          <h2 id="sec-1" className={heading}>1. 社内Wi-Fiで起きやすいこと：設定を見直す理由</h2>
          <p className={paragraph}>Wi-Fiの電波は事務所の外の廊下や駐車場にも届くことがあり、届く範囲にいれば誰でもネットワーク名（SSID）を見られます。そのため、ケーブルでつなぐ有線LANより、設定の甘さが危険につながりやすくなります。</p>
          <p className={paragraph}>総務省の「公衆Wi-Fi提供者向け セキュリティ対策の手引き」（令和7年2月版）には、業務用のネットワークで宿泊者にWi-Fiを提供した結果、事務室のコピー機のファイルが宿泊者のパソコンから見えていた、という例が載っています。来客にWi-Fiを貸している会社でも、同じことが起こりえます。</p>
          <p className={paragraph}>少人数の会社で起きやすいのは、たとえば次のような状態です。</p>
          <ul className="list-disc pl-6 text-[#30343F] leading-[2] space-y-2">
            <li>ルーターを付けた業者や社員が辞め、管理画面に入れる人が誰もいない</li>
            <li>Wi-Fiのパスワードを何年も変えておらず、辞めた社員や出入りの業者も知っている</li>
            <li>来客や社員の私物のスマホが、業務用のパソコンや複合機と同じネットワークにつながっている</li>
            <li>何年も前に買ったルーターを使い続けていて、メーカーのサポートが終わっている</li>
          </ul>

          <h2 id="sec-2" className={heading}>2. まず確かめる7つの項目（点検表）</h2>
          <p className={paragraph}>総務省の手引きと「自宅Wi-Fi利用者向け 簡易マニュアル」が勧める対策を、7つの項目にまとめました。ルーターの管理画面を開き、上から順に見ていきます。管理画面の開き方は、本体のラベルや説明書に書かれています。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="社内Wi-Fiの7つの点検項目（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[680px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>社内Wi-Fiの7つの点検項目</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">項目</th><th scope="col" className="p-4 text-left">どこを見るか</th><th scope="col" className="p-4 text-left">この状態ならよい</th></tr></thead>
              <tbody>
                {[
                  ['1. 暗号化方式', '管理画面の無線の設定（「セキュリティ」「暗号化」などの欄）', 'WPA2（AES）またはWPA3。WEP、WPA、TKIP、暗号化なしのネットワーク名が残っていない'],
                  ['2. Wi-Fiのパスワード', '無線の設定の「暗号化キー」「パスワード」の欄と、事務所の壁や机', '推測されにくく、掲示していない。知っている人を把握している'],
                  ['3. 管理画面のパスワード', '管理画面に入るときのパスワード', '初期値から変えてあり、知っている人が2人程度いる'],
                  ['4. ファームウェア', '管理画面の「ファームウェア」「更新」の欄', '最新になっている。自動更新があれば有効になっている'],
                  ['5. サポート期限', 'メーカーのサイト（型番とサポート期限で調べる）', 'サポート期限が切れていない'],
                  ['6. 使っていない機能', 'VPN、DDNS、外部からの管理画面への接続、UPnPなどの設定', '使っていない機能は無効。見覚えのない設定やアカウントがない'],
                  ['7. 来客用・私物用の分離', 'ネットワーク名（SSID）の一覧と、ゲスト用の設定', '来客や私物のスマホは、業務用と分けたネットワークにつないでいる']
                ].map(([item, where, ok]) => <tr key={item}><th scope="row" className={rowHead}>{item}</th><td className={cell}>{where}</td><td className={cell}>{ok}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>点検の結果は、機器の型番、置き場所、管理画面に入れる人、パスワードの保管場所と一緒に記録しておくと、次の点検や担当の交代が楽になります。記録のしかたは、<a href="/articles/it-asset-inventory-sme" className={link}>IT資産管理台帳の作り方（少人数の会社向け）</a>の「ネットワーク・周辺機器」のシートが使えます。</p>

          <h2 id="sec-3" className={heading}>3. 暗号化とパスワードを見直す（項目1〜3）</h2>
          <h3 className={subheading}>項目1：暗号化方式はWPA2（AES）かWPA3にする</h3>
          <p className={paragraph}>暗号化方式は、電波でやり取りする中身を第三者に読まれないようにする仕組みの種類です。総務省の資料では、セキュリティ方式は「WPA2またはWPA3」を選び、WPA2で「TKIP」と「AES」を選べる場合は「AES」を選ぶよう勧めています。WEPは暗号を短時間で解読する方法が知られており、WPAも現在は推奨されていません。</p>
          <p className={paragraph}>WPA3は2018年に発表された新しい方式で、WPA2で報告されていた弱点も解消されています。ルーターとつなぐ機器がどちらもWPA3に対応していればWPA3にします。古い複合機などがWPA3に対応していないときは、WPA2（AES）にしておきます。</p>
          <p className={paragraph}>見落としやすいのが、1台のルーターが持つ2つ目以降のネットワーク名です。総務省の資料では、古い暗号化方式が設定されたものがある機種もあるとして、使わない場合は止めるよう案内しています。</p>
          <h3 className={subheading}>項目2：Wi-Fiのパスワードは掲示せず、知っている人を絞る</h3>
          <p className={paragraph}>少人数の会社のWi-Fiの多くは、全員が同じパスワードでつなぐ方式（WPA2パーソナル、WPA3パーソナル）です。総務省の手引きでは、WPA2パーソナルの暗号化キー（Wi-Fiのパスワード）が知られていると、条件が整えば通信の中身を比較的容易に解読されてしまうことや、同じネットワーク名とパスワードで偽のWi-Fiを置かれるおそれがあることを説明しています。</p>
          <p className={paragraph}>壁や受付にパスワードを貼っているなら、はがします。来客には来客用のネットワークを案内し、業務用のパスワードは社員と必要な業者だけが知っている状態にします。</p>
          <h3 className={subheading}>項目3：管理画面のパスワードを初期値から変える</h3>
          <p className={paragraph}>管理画面のパスワードは、Wi-Fiにつなぐためのパスワードとは別のもので、ルーターの設定を変えるためのものです。初期値のまま使うと、同じ機種で共通だったり推測しやすかったりして、第三者に設定を書き換えられるおそれがあります。総務省の手引きは、推測されにくいものに速やかに変えるよう求めています。</p>
          <p className={paragraph}>変えたパスワードは、社長と担当者など2人程度が分かるようにし、決まった場所に保管します。1人しか知らないと、その人が辞めたときに誰も設定を変えられません。パスワードの保管については、<a href="/articles/sme-password-management-mfa" className={link}>中小企業のパスワード管理と多要素認証の始め方</a>も参考にしてください。</p>

          <h2 id="sec-4" className={heading}>4. ルーターの更新と使っていない機能を見直す（項目4〜6）</h2>
          <h3 className={subheading}>項目4：ファームウェアを最新にし、自動更新を有効にする</h3>
          <p className={paragraph}>ファームウェアは、ルーターの中で動いているソフトで、弱点が見つかるとメーカーが直した版を出します。総務省の手引きでは、導入したときだけでなく、使っている間も新しい版が出ていないかを定期的に確かめ、自動更新ができる機種なら有効にしておくことを勧めています。</p>
          <h3 className={subheading}>項目5：サポート期限が切れた機器は買い替える</h3>
          <p className={paragraph}>メーカーのサポートが終わった機器には、新しい弱点が見つかってもファームウェアが出ません。総務省の資料では、「メーカー名＋型番＋サポート期限」で検索すると期限を確かめられることが多いと紹介しています。期限が切れていたら、買い替えを計画します。買い替えるときは、ファームウェアの自動更新に対応した機種を選ぶと、その後の手間が減ります。</p>
          <h3 className={subheading}>項目6：使っていない機能を止め、見覚えのない設定がないか見る</h3>
          <p className={paragraph}>ルーターには、外出先からつなぐためのVPN機能、決まった名前で外からつなげるDDNS機能、インターネットから管理画面に入れる機能、機器同士が自動で認識し合うUPnPなどがあります。総務省の資料では、使わない機能は無効にし、設定が勝手に変えられていないかも定期的に確かめるよう案内しています。</p>
          <p className={paragraph}>たとえば、VPNを使っていないのに有効になっている、見覚えのないVPNのアカウントがある、といった場合は注意が必要です。総務省の資料では、こうした場合に、初期化して不要な設定を無効にし、ファームウェアを更新してパスワードを変えるよう勧めています。ただし、社外から社内につなぐためにVPNを使っている会社もあるため、止める前に誰が何のために使っているかを確かめてください。</p>
          <div className={ac.promo}>
            <img src={promoHeroSrc} alt="" className={ac.promoHero} loading="lazy" />
            <span aria-hidden="true" className={ac.promoLabel}>ARCLE TIP!</span>
            <p className={ac.promoTitle}>Wi-Fiの設定を見てほしい方へ</p>
            <p className={paragraph}>Arcleの情シス代行では、社内のネットワークやWi-Fi環境の見直しのご相談をお受けしています。ライトプランは月額3万円〜（税抜）で、メールやチャット、リモート操作でご相談いただけます。訪問でのサポートにも対応しています。</p>
            <a href={service.href} className="inline-flex items-center gap-2 text-svc-josys font-bold hover:underline underline-offset-4">情シス代行の対応内容を確認する<ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
          </div>

          <h2 id="sec-5" className={heading}>5. 来客用・私物スマホ用のWi-Fiを分ける（項目7）</h2>
          <p className={paragraph}>総務省の手引きは、業務用のネットワークで来訪者向けのWi-Fiを提供することは避け、業務用と提供用のネットワークを分けるよう求めています。分け方には、回線や機器を別にする方法と、VLANという技術で1つの機器の中を別々のネットワークに分ける方法があります。この手引きは、施設の利用者限定でWi-Fiを提供する場合も対象としています。</p>
          <p className={paragraph}>少人数の会社では、次のどれかで分けるのが現実的です。</p>
          <div className={`overflow-x-auto my-7 ${ac.tableWrap}`} role="region" aria-label="来客用Wi-Fiの分け方（横にスクロールできます）" tabIndex={0}>
            <table className="w-full min-w-[640px] text-sm border-collapse text-[#30343F]">
              <caption className={ac.caption}>来客用Wi-Fiの分け方</caption>
              <thead className={ac.thead}><tr><th scope="col" className="p-4 text-left">方法</th><th scope="col" className="p-4 text-left">向いている会社</th><th scope="col" className="p-4 text-left">気をつけること</th></tr></thead>
              <tbody>
                {[
                  ['今のルーターの来客用（ゲスト用）ネットワークの機能を使う', '来客は時々で、費用をかけずに始めたい', '機能の名前や、社内の機器に届かないようにできるかは機種で違う。設定したら届かないことを必ず確かめる'],
                  ['来客用に別の回線と機器を用意する', '来客が多い、店舗や待合室がある', '回線の費用がかかる。業務用の機器とつながないように配線する'],
                  ['法人向けの機器でネットワークを分ける（VLAN）', '業務用・来客用・私物用など複数に分けたい', '設定に知識が要る。設定した内容を記録し、引き継げるようにしておく']
                ].map(([way, fit, note]) => <tr key={way}><th scope="row" className={rowHead}>{way}</th><td className={cell}>{fit}</td><td className={cell}>{note}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={paragraph}>来客用のネットワークでは、つないだ端末同士が通信できないようにする機能も有効にします。総務省の手引きでは、この機能は「プライバシーセパレータ」などの名前で、一般的なルーターに載っていると説明しています。</p>
          <p className={paragraph}>設定が終わったら、来客用のネットワークにスマホをつなぎ、社内の共有フォルダや複合機、NAS（社内の共有ファイルを置く機器）が見えないことを確かめます。見えてしまうなら、分け方が足りていません。実際につないで確かめることで、設定したつもりで分かれていなかった、という失敗を防げます。</p>
          <p className={paragraph}>社員の私物のスマホも、来客用のネットワークにつなぐと決めておくと安全です。私物の端末は、会社で更新やウイルス対策を管理できないためです。「業務用のWi-Fiにつないでよいのは会社の機器だけ」と一文で決め、社員に伝えておきます。</p>

          <h2 id="sec-6" className={heading}>6. 退職者が出たときと、年1回の見直し</h2>
          <p className={paragraph}>全員が同じパスワードでつなぐ方式では、辞めた社員もパスワードを知ったままです。退職者が出たら業務用のWi-Fiのパスワードを変えます。すべての機器でつなぎ直しが要るため、次の順番で進めます。</p>
          <ol className="list-decimal pl-6 text-[#30343F] leading-[2] space-y-2">
            <li>業務用のWi-Fiにつないでいる機器を書き出す（パソコン、複合機、NAS、会議室のテレビなど）</li>
            <li>パスワードを変える日時を決め、社員に知らせる。複合機などは、設定のしかたを事前に確かめておく</li>
            <li>決めた日時にパスワードを変え、書き出した機器を1台ずつつなぎ直す</li>
            <li>新しいパスワードを保管場所に記録し、古いパスワードを書いたメモを処分する</li>
          </ol>
          <p className={`${paragraph} mt-4`}>辞めた人が管理画面のパスワードも知っていたなら、そちらも変えます。Microsoft 365などのアカウントの止め方は、<a href="/articles/retired-employee-m365-account" className={link}>退職者のMicrosoft 365アカウントの止め方とデータの引き継ぎ</a>で紹介しています。</p>
          <p className={paragraph}>退職のほかに、年に1回、決まった月に次のチェックリストで点検します。</p>
          <div className={ac.box}>
            <p className={ac.boxTitle}>社内Wi-Fiの年1回の点検チェックリスト</p>
            <ul className="space-y-2 text-[#30343F] leading-[2]">
              {[
                '暗号化方式がWPA2（AES）かWPA3で、古い方式のネットワーク名が残っていない',
                'Wi-Fiのパスワードがどこにも貼られておらず、辞めた人が知っているままになっていない',
                '管理画面のパスワードが初期値ではなく、2人程度が保管場所を知っている',
                'ファームウェアが最新で、自動更新が有効になっている',
                'ルーターとWi-Fiの機器のサポート期限が切れていない',
                '使っていないVPN、DDNS、外部からの管理画面への接続、UPnPが無効で、見覚えのない設定がない',
                '来客用のネットワークから、社内の共有フォルダや複合機が見えない'
              ].map((item) => <li key={item} className="flex gap-3"><span aria-hidden="true" className={ac.check} />{item}</li>)}
            </ul>
          </div>

          <h2 id="sec-7" className={heading}>7. 家庭用のルーターで足りるかの目安</h2>
          <p className={paragraph}>家電量販店で買える家庭用のルーターでも、7つの項目を満たせば、少人数の会社の最低限の守りはできます。一方で、次のような事情がある会社は、法人向けの機器や、業者に設定と保守を頼むことを考える時期です。</p>
          <ul className="list-disc pl-6 text-[#30343F] leading-[2] space-y-2">
            <li>来客が多く、業務用・来客用・私物用など、ネットワークを3つ以上に分けたい</li>
            <li>入社や退職が多く、退職のたびに全員でパスワードを変えるのが負担になっている</li>
            <li>ルーターの管理画面に入れる人がおらず、設定を誰も把握していない</li>
          </ul>
          <p className={`${paragraph} mt-4`}>法人向けの機器には、社員ごとのIDでつなぐ方式（エンタープライズ方式）を使えるものがあり、辞めた人だけを止められます。準備と管理の手間がかかるため、見合うかを見て決めます。料金や機能は機器や業者ごとに違うため、最新の情報は各社の公式サイトで確認してください。</p>
          <p className={paragraph}>どの方法でも、設定を1人だけが知っている状態は避け、型番や管理画面に入れる人、主な設定を記録しておきます。引き継ぎの進め方は、<a href="/articles/it-handover-when-staff-leaves" className={link}>ITに詳しい社員が辞めるときの引き継ぎチェックリスト</a>も参考にしてください。</p>

          <h2 id="sec-8" className={heading}>まとめ：7つの項目を確かめ、来客用を分ける</h2>
          <p className={paragraph}>社内Wi-Fiのセキュリティは、暗号化方式、2つのパスワード、ファームウェア、サポート期限、使っていない機能、来客用・私物用の分離の7つの項目で確かめられます。来客用のネットワークでは、社内の機器が見えないことを実際に確かめます。退職者が出たらWi-Fiのパスワードを変え、年に1回は点検します。まずは今週、ルーターの管理画面に入れるかどうかを確かめるところから始めてみてください。</p>

          <section className="mt-14">
            <h2 id="faq" className={heading}>よくある質問</h2>
            <div className={ac.faq}>
              {faqs.map((faq) => <div key={faq.q}><h3 className={ac.faqQ}>{faq.q}</h3><p>{faq.a}</p></div>)}
            </div>
          </section>
          <ArticleSources service="josys" items={[
            { label: '総務省「公衆Wi-Fi提供者向け セキュリティ対策の手引き」（令和7年2月版）', url: soumuProvider },
            { label: '総務省「自宅Wi-Fi利用者向け 簡易マニュアル」（令和7年2月版）', url: soumuHome },
            { label: '総務省「無線LAN（Wi-Fi）の安全な利用（セキュリティ対策）について」', url: 'https://www.soumu.go.jp/main_sosiki/cybersecurity/wi-fi/' }
          ]}/>
          <ArticleWorks service="josys"/>
          <section className={ac.related}>
            <h2 className={ac.h2Flat.josys}>関連記事</h2>
            <div className="space-y-3">
              <a href="/articles/it-asset-inventory-sme" className={ac.relatedLink}>IT資産管理台帳の作り方（少人数の会社向け）</a>
              <a href="/articles/sme-password-management-mfa" className={ac.relatedLink}>中小企業のパスワード管理と多要素認証の始め方</a>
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

export default ArticleOfficeWifiSecurity;
