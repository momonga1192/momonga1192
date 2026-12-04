import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// お役立ち記事（/articles/〇〇）が、どこまで・どのくらい読まれ、どの案内が押されたかをGA4に送る。
// - article_scroll：本文（<article>）の 25・50・75・100% まで画面に入ったとき。percent_scrolled はGA4の既定の「スクロール率」で見られる
// - article_read_time：タブを開いて見ていた時間が 30・60・120・300 秒に届いたとき（別のタブにいる間は数えない）。read_seconds
// - article_cta_click：記事のページでサイト内のリンクが押されたとき。cta は data-cta の値（近い親要素も見る）、なければ置き場所から決める
const SCROLL_MARKS = [25, 50, 75, 100];
const TIME_MARKS = [30, 60, 120, 300];

const send = (name: string, params: Record<string, unknown>) => window.gtag?.('event', name, params);

const ctaOf = (a: HTMLAnchorElement): string => {
  const marked = a.closest<HTMLElement>('[data-cta]');
  if (marked?.dataset.cta) return marked.dataset.cta;
  if (a.closest('header, nav')) return 'nav';
  if (a.closest('footer')) return 'footer';
  if (a.closest('article')) return 'body';
  return 'other';
};

const TrackArticleReading: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!/^\/articles\/[^/]+/.test(pathname) || typeof window === 'undefined') return;

    // どこまで読んだか：本文の下端が、画面の下端からどれだけ上に来たか
    const sentScroll = new Set<number>();
    const onScroll = () => {
      const article = document.querySelector('article');
      if (!article) return;
      const rect = article.getBoundingClientRect();
      if (rect.height <= 0) return;
      const percent = ((window.innerHeight - rect.top) / rect.height) * 100;
      for (const mark of SCROLL_MARKS) {
        if (percent >= mark && !sentScroll.has(mark)) {
          sentScroll.add(mark);
          send('article_scroll', { percent_scrolled: mark });
        }
      }
    };

    // 見ていた時間：1秒ごとに、タブが前に出ているときだけ数える
    let seconds = 0;
    const timer = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      seconds += 1;
      if (TIME_MARKS.includes(seconds)) send('article_read_time', { read_seconds: seconds });
      if (seconds >= TIME_MARKS[TIME_MARKS.length - 1]) window.clearInterval(timer);
    }, 1000);

    // サイト内のリンクのクリック（画面の移動より先に送れるよう、捕捉の段階で拾う）
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a');
      if (!(a instanceof HTMLAnchorElement)) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === pathname) return;
      send('article_cta_click', { cta: ctaOf(a), link_url: url.pathname, transport_type: 'beacon' });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('click', onClick, true);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('click', onClick, true);
      window.clearInterval(timer);
    };
  }, [pathname]);

  return null;
};

export default TrackArticleReading;
