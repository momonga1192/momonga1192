import React from 'react';
import { ArrowRight } from 'lucide-react';
import { services, type ServiceKey } from '../next/theme';

// 記事の冒頭（「この記事の結論」のすぐ下）に置く、短いサービスへの案内。
// 検索から来た人の多くは数十秒で帰るため、最後まで読まなくても目に入る位置に1つ置く。
// クリックは TrackArticleReading が cta=top として送る
const accent: Record<ServiceKey, string> = {
  josys: 'border-svc-josys text-svc-josys',
  data: 'border-svc-data text-svc-data',
  ai: 'border-svc-ai text-svc-ai',
  web: 'border-svc-web text-svc-web'
};

const ArticleTopCta: React.FC<{ service: ServiceKey; children: React.ReactNode }> = ({ service, children }) => {
  const svc = services.find((s) => s.key === service)!;
  return (
    <aside data-cta="top" aria-label={`${svc.name}のご案内`} className={`-mt-4 mb-10 border-l-[6px] bg-[#FAF3E0] px-5 py-4 ${accent[service].split(' ')[0]}`}>
      <p className="text-[15px] leading-[1.9] text-[#30343F]">{children}</p>
      <p className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-[15px] font-bold">
        <a href={svc.href} className={`inline-flex items-center gap-1.5 underline underline-offset-4 ${accent[service].split(' ')[1]}`}>
          {svc.name}の対応内容を見る<ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
        <a href="/contact" className="inline-flex items-center gap-1.5 text-[#111] underline underline-offset-4">
          無料で相談する<ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </p>
    </aside>
  );
};

export default ArticleTopCta;
