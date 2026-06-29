/* =========================================
   공통 헤더/푸터 인클루드 + 공통 기능
   ========================================= */

// ── 경로 깊이 자동 감지 ──────────────────
function getRootPath() {
  const depth = location.pathname.split('/').filter(Boolean).length;
  // index.html → depth 1, pages/xxx/yyy.html → depth 3
  if (location.pathname.includes('/pages/')) {
    const parts = location.pathname.split('/pages/')[1].split('/');
    return '../'.repeat(parts.length);
  }
  return '';
}
const ROOT = getRootPath();

// ── 현재 GNB 활성화 감지 ─────────────────
function getActiveGnb() {
  const p = location.pathname;
  if (p.includes('/company/')) return 'company';
  if (p.includes('/brand/'))   return 'brand';
  if (p.includes('/product/')) return 'product';
  if (p.includes('/knowledge/')) return 'knowledge';
  if (p.includes('/news/') || p.includes('/support/') || p.includes('contact') || p.includes('b2b')) return 'news';
  return '';
}

// ── 헤더 HTML ────────────────────────────
function renderHeader() {
  const active = getActiveGnb();
  const r = ROOT;
  return `
<div class="util-bar">
  <div class="inner">
    <ul class="util-left">
      <li><a href="${r}pages/company/overview.html">그룹 소개</a></li>
      <li><a href="${r}pages/contact.html">문의하기</a></li>
      <li><a href="${r}pages/b2b.html">B2B 납품</a></li>
    </ul>
    <ul class="util-right">
      <li><a href="https://www.instagram.com/pcarmall_official/" target="_blank" rel="noopener">Instagram</a></li>
      <li><a href="https://www.youtube.com/c/pcarmall" target="_blank" rel="noopener">YouTube</a></li>
      <li><a href="http://blog.naver.com/pcarmall" target="_blank" rel="noopener">Blog</a></li>
      <li class="divider"></li>
      <li><a href="https://pcarmall.com" target="_blank" rel="noopener" class="util-shop">쇼핑몰 바로가기 →</a></li>
    </ul>
  </div>
</div>

<header id="header">
  <div class="header-inner inner">
    <h1 class="logo">
      <a href="${r}index.html">
        <span class="logo-mark">PC</span>
        <span class="logo-text">PICA<em>MALL</em></span>
      </a>
    </h1>
    <nav id="gnb">
      <ul class="gnb-list">
        <li class="gnb-item has-sub ${active==='company'?'active':''}">
          <a href="${r}pages/company/overview.html" class="gnb-link">그룹 소개</a>
          <div class="mega-menu">
            <div class="mega-inner inner">
              <div class="mega-col">
                <strong class="mega-title">그룹 소개</strong>
                <ul>
                  <li><a href="${r}pages/company/overview.html">그룹 개요</a></li>
                  <li><a href="${r}pages/company/ceo.html">대표이사 인사말</a></li>
                  <li><a href="${r}pages/company/history.html">연혁</a></li>
                  <li><a href="${r}pages/company/vision.html">비전 &amp; 미션</a></li>
                  <li><a href="${r}pages/company/location.html">찾아오시는 길</a></li>
                </ul>
              </div>
              <div class="mega-col">
                <strong class="mega-title">경영 철학</strong>
                <ul>
                  <li><a href="${r}pages/company/network.html">파트너 네트워크</a></li>
                </ul>
              </div>
            </div>
          </div>
        </li>
        <li class="gnb-item has-sub ${active==='brand'?'active':''}">
          <a href="${r}pages/brand/pcarmall.html" class="gnb-link">브랜드</a>
          <div class="mega-menu">
            <div class="mega-inner inner">
              <div class="mega-col">
                <strong class="mega-title">피카몰</strong>
                <ul>
                  <li><a href="${r}pages/brand/pcarmall.html">브랜드 소개</a></li>
                  <li><a href="https://pcarmall.com" target="_blank">쇼핑몰 바로가기</a></li>
                  <li><a href="${r}pages/b2b.html">B2B 납품몰</a></li>
                </ul>
              </div>
              <div class="mega-col">
                <strong class="mega-title">LISTA 엔진오일</strong>
                <ul>
                  <li><a href="${r}pages/brand/lista.html">브랜드 소개</a></li>
                  <li><a href="${r}pages/brand/lista-product.html">제품 라인업</a></li>
                  <li><a href="${r}pages/brand/lista-lab.html">리스타 연구소</a></li>
                  <li><a href="${r}pages/brand/lista-analysis.html">오일 분석 서비스</a></li>
                  <li><a href="${r}pages/brand/lista-partners.html">오프라인 파트너</a></li>
                </ul>
              </div>
              <div class="mega-col">
                <strong class="mega-title">파트너십 &amp; 아카데미</strong>
                <ul>
                  <li><a href="${r}pages/brand/dow.html">DOW 파트너십</a></li>
                  <li><a href="${r}pages/brand/circuit.html">서킷스토리 아카데미</a></li>
                </ul>
              </div>
            </div>
          </div>
        </li>
        <li class="gnb-item has-sub ${active==='product'?'active':''}">
          <a href="${r}pages/product/index.html" class="gnb-link">제품 정보</a>
          <div class="mega-menu">
            <div class="mega-inner inner">
              <div class="mega-col">
                <strong class="mega-title">엔진오일</strong>
                <ul>
                  <li><a href="${r}pages/product/metallocene.html">메탈로센 시리즈</a></li>
                  <li><a href="${r}pages/product/supernormal.html">슈퍼노멀 시리즈</a></li>
                  <li><a href="${r}pages/product/racing.html">레이싱 시리즈</a></li>
                  <li><a href="${r}pages/product/motorocket.html">모토로켓 (바이크)</a></li>
                </ul>
              </div>
              <div class="mega-col">
                <strong class="mega-title">케미컬 &amp; 첨가제</strong>
                <ul>
                  <li><a href="${r}pages/product/additive.html">엔진오일 첨가제</a></li>
                  <li><a href="${r}pages/product/fuel-additive.html">연료첨가제</a></li>
                  <li><a href="${r}pages/product/carcare.html">카케어 제품</a></li>
                </ul>
              </div>
              <div class="mega-col">
                <strong class="mega-title">오일 추천</strong>
                <ul>
                  <li><a href="${r}pages/product/guide.html">내 차 오일 찾기</a></li>
                  <li><a href="${r}pages/brand/lista-analysis.html">오일 분석 신청</a></li>
                </ul>
              </div>
            </div>
          </div>
        </li>
        <li class="gnb-item has-sub ${active==='knowledge'?'active':''}">
          <a href="${r}pages/knowledge/index.html" class="gnb-link">윤활유 지식</a>
          <div class="mega-menu">
            <div class="mega-inner inner">
              <div class="mega-col">
                <strong class="mega-title">기초 지식</strong>
                <ul>
                  <li><a href="${r}pages/knowledge/what-is-oil.html">엔진오일이란?</a></li>
                  <li><a href="${r}pages/knowledge/base-oil.html">기유(Base Oil)란?</a></li>
                  <li><a href="${r}pages/knowledge/additive-info.html">첨가제란?</a></li>
                  <li><a href="${r}pages/knowledge/glossary.html">윤활유 용어사전</a></li>
                </ul>
              </div>
              <div class="mega-col">
                <strong class="mega-title">전문 콘텐츠</strong>
                <ul>
                  <li><a href="${r}pages/knowledge/mpao.html">mPAO 기술이란?</a></li>
                  <li><a href="${r}pages/knowledge/voa-uoa.html">신유/사용유 분석</a></li>
                  <li><a href="${r}pages/knowledge/youtube.html">유튜브 강의</a></li>
                </ul>
              </div>
            </div>
          </div>
        </li>
        <li class="gnb-item has-sub ${active==='news'?'active':''}">
          <a href="${r}pages/news/index.html" class="gnb-link">뉴스룸</a>
          <div class="mega-menu">
            <div class="mega-inner inner">
              <div class="mega-col">
                <strong class="mega-title">뉴스룸</strong>
                <ul>
                  <li><a href="${r}pages/news/index.html">그룹 소식</a></li>
                  <li><a href="${r}pages/news/notice.html">공지사항</a></li>
                </ul>
              </div>
              <div class="mega-col">
                <strong class="mega-title">고객지원</strong>
                <ul>
                  <li><a href="${r}pages/support/faq.html">자주 묻는 질문</a></li>
                  <li><a href="${r}pages/support/review.html">사용 후기</a></li>
                  <li><a href="${r}pages/contact.html">문의하기</a></li>
                </ul>
              </div>
            </div>
          </div>
        </li>
        <li class="gnb-item">
          <a href="${r}pages/b2b.html" class="gnb-link gnb-cta">B2B 납품</a>
        </li>
      </ul>
    </nav>
    <div class="header-tools">
      <button class="btn-search" id="btnSearch" aria-label="검색">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
      </button>
    </div>
  </div>
</header>

<div class="search-layer" id="searchLayer">
  <div class="search-inner">
    <form class="search-form" onsubmit="return false;">
      <input type="text" placeholder="검색어를 입력하세요" class="search-input">
      <button type="submit" class="search-submit">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
      </button>
    </form>
    <button class="search-close" id="searchClose">✕</button>
  </div>
</div>`;
}

// ── 푸터 HTML ────────────────────────────
function renderFooter() {
  const r = ROOT;
  return `
<footer id="footer">
  <div class="footer-top">
    <div class="inner">
      <div class="footer-nav-wrap">
        <div class="fnav-col">
          <strong>그룹 소개</strong>
          <ul>
            <li><a href="${r}pages/company/overview.html">그룹 개요</a></li>
            <li><a href="${r}pages/company/ceo.html">대표이사 인사말</a></li>
            <li><a href="${r}pages/company/history.html">연혁</a></li>
            <li><a href="${r}pages/company/vision.html">비전 &amp; 미션</a></li>
            <li><a href="${r}pages/company/location.html">찾아오시는 길</a></li>
          </ul>
        </div>
        <div class="fnav-col">
          <strong>브랜드</strong>
          <ul>
            <li><a href="${r}pages/brand/pcarmall.html">피카몰</a></li>
            <li><a href="${r}pages/brand/lista.html">LISTA 엔진오일</a></li>
            <li><a href="${r}pages/brand/dow.html">DOW 파트너십</a></li>
            <li><a href="${r}pages/brand/circuit.html">서킷스토리 아카데미</a></li>
          </ul>
        </div>
        <div class="fnav-col">
          <strong>제품 정보</strong>
          <ul>
            <li><a href="${r}pages/product/metallocene.html">메탈로센 시리즈</a></li>
            <li><a href="${r}pages/product/supernormal.html">슈퍼노멀 시리즈</a></li>
            <li><a href="${r}pages/product/racing.html">레이싱 시리즈</a></li>
            <li><a href="${r}pages/product/motorocket.html">모토로켓</a></li>
            <li><a href="${r}pages/product/additive.html">첨가제</a></li>
          </ul>
        </div>
        <div class="fnav-col">
          <strong>뉴스룸</strong>
          <ul>
            <li><a href="${r}pages/news/index.html">그룹 소식</a></li>
            <li><a href="${r}pages/news/notice.html">공지사항</a></li>
          </ul>
        </div>
        <div class="fnav-col">
          <strong>고객지원</strong>
          <ul>
            <li><a href="${r}pages/support/faq.html">자주 묻는 질문</a></li>
            <li><a href="${r}pages/support/review.html">사용 후기</a></li>
            <li><a href="${r}pages/contact.html">문의하기</a></li>
            <li><a href="${r}pages/b2b.html">B2B 납품 문의</a></li>
          </ul>
        </div>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <div class="inner">
      <div class="footer-bottom-inner">
        <div class="footer-info">
          <div class="footer-logo-wrap">
            <span class="footer-logo-mark">PC</span>
            <span class="footer-logo-text">PICAMALL</span>
          </div>
          <address>
            <span>서울특별시 중랑구 신내로12길 27 (신내동)</span>
            <span>대표자: 조형래</span>
            <span>TEL: 02-6212-9900</span>
            <span>FAX: 02-6212-9004</span>
            <span>E-MAIL: lista@pcarmall.com</span>
          </address>
          <p class="copyright">© 2025 피카몰. All Rights Reserved.</p>
        </div>
        <div class="footer-right">
          <ul class="footer-policy">
            <li><a href="#">개인정보처리방침</a></li>
            <li><a href="#">이용약관</a></li>
            <li><a href="${r}pages/sitemap.html">사이트맵</a></li>
          </ul>
          <div class="footer-sns">
            <a href="https://www.instagram.com/pcarmall_official/" target="_blank" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="https://www.youtube.com/c/pcarmall" target="_blank" aria-label="YouTube">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>
            </a>
            <a href="http://blog.naver.com/pcarmall" target="_blank" aria-label="Blog">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            </a>
          </div>
          <div class="family-site">
            <select onchange="if(this.value)window.open(this.value,'_blank');this.selectedIndex=0;">
              <option value="">Family Site</option>
              <option value="https://pcarmall.com">피카몰 쇼핑몰</option>
              <option value="https://lista.kr">리스타 엔진오일</option>
              <option value="https://pcarmallb2b.com">피카몰 B2B</option>
              <option value="https://www.dow.com/ko-kr.html">Dow Korea</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  </div>
</footer>
<button class="btn-top" id="btnTop" aria-label="맨 위로">
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"/></svg>
</button>`;
}

// ── DOM 삽입 ─────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
  // 헤더 삽입
  const headerPlaceholder = document.getElementById('site-header');
  if (headerPlaceholder) headerPlaceholder.outerHTML = renderHeader();

  // 푸터 삽입
  const footerPlaceholder = document.getElementById('site-footer');
  if (footerPlaceholder) footerPlaceholder.outerHTML = renderFooter();

  // 공통 기능 초기화
  initCommon();
});

function initCommon() {
  // Header scroll
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 10);
    });
  }

  // Top button
  const btnTop = document.getElementById('btnTop');
  if (btnTop) {
    window.addEventListener('scroll', () => {
      btnTop.classList.toggle('visible', window.scrollY > 400);
    });
    btnTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Search layer
  const searchLayer = document.getElementById('searchLayer');
  document.getElementById('btnSearch')?.addEventListener('click', () => {
    searchLayer?.classList.add('open');
    searchLayer?.querySelector('.search-input')?.focus();
  });
  document.getElementById('searchClose')?.addEventListener('click', () => {
    searchLayer?.classList.remove('open');
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') searchLayer?.classList.remove('open');
  });

  // Fade-in observer
  const fadeEls = document.querySelectorAll('.fade-in');
  if (fadeEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, i * 80);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    fadeEls.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(18px)';
      el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
      io.observe(el);
    });
  }
}
