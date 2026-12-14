# ZERO LOG

프론트엔드 개발자 제로의 개발 블로그다.
실무에서 부딪힌 문제를 트러블슈팅 위주로 기록한다.

👉 https://zero-log-two.vercel.app

<!-- 대문 인터랙션 GIF 자리 -->

## 기록하는 것

지금까지 17편을 썼다. 대부분 실무에서 직접 부딪힌 문제다.

| 분류 | 글 |
|------|-----|
| 게임 개발 | Locked Out, 나의 첫 스팀 게임 출시 도전기 1편 / Bedmate, 나의 첫 스팀 게임 출시 도전기 2편 |
| 성능 | LCP 14.5s → 2.3s, RSC 전환으로 84% 줄인 이야기 / `'use client'` 파일에서 서버 함수를 import하면 SSR prefetch가 무력화된다 |
| 아키텍처 | BFF 레이어, 결국 걷어냈다 / 사내 CMS를 만들며 배운 것들 |
| 인프라 | GitOps 이해하기 / Strangler 패턴으로 EKS 전환하며 Next.js 정적 리소스 경로 맞추기 / Vercel 환경 변수의 sensitive vs non-sensitive |
| SEO | AI가 인용하게 만드는 구조화 데이터 / 붙여둔 구조화 데이터가 6주 뒤 캐러셀로 떴다 |
| AI 활용 | AI 에이전트한테 일 시키려고 AGENTS.md를 썼다 / 노션 링크만 던지면 TIL을 대신 써주는 Claude Code 스킬 만들기 |
| 그 밖에 | i18n key값에 콜론을 허용하기 / Git 서브모듈 gitlink의 정체 / Tailwind v4 엔진을 한 모델로 이해하기 / 새로고침 때만 상태를 초기화하고 싶다면 |

스팀 출시기 시리즈는 목록 맨 위에 고정해 두었다.

## 대문 인터랙션

블로그 대문은 Three.js 셰이더로 직접 만들었다.

- **ZERO LOG 글자 왜곡**: 글자를 캔버스에 그려 텍스처로 쓰고, 마우스 주변만 셰이더로 일그러뜨린다.
- **흩어지는 소개 문구**: 소개 문구를 한 글자씩 파티클로 쪼개서 마우스를 따라 떠다니게 했다.
- **빛의 소용돌이**: 커서 위치에 빛 덩어리가 따라오고, 가만히 두면 혼자 떠돈다.

예쁜 것보다 신경 쓴 건 **무겁지 않게** 만드는 것이었다.

- 탭이 숨겨지거나 대문이 화면 밖으로 나가면 렌더 루프를 멈춘다. (`visibilitychange`, `IntersectionObserver`)
- 터치 기기나 코어가 적은 기기에서는 파티클 수를 절반 가까이 줄인다.
- `prefers-reduced-motion` 이 켜져 있으면 움직임을 끄고 정적인 화면만 보여준다.

## 글 고정

frontmatter 에 `pinned` 를 넣으면 글 목록과 대문의 맨 위에 고정된다. 숫자가 작을수록 위에 온다.

```yaml
pinned: 1
```

## 기술 스택

| 분류 | 스택 | 고른 이유 |
|------|------|-----------|
| Framework | ![Astro](https://img.shields.io/badge/Astro-BC52EE?style=flat&logo=astro&logoColor=white) | 글 페이지는 JS 없이 정적으로 내보내고, 대문에만 스크립트를 붙일 수 있어서 |
| Language | ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white) | |
| Content | ![MDX](https://img.shields.io/badge/MDX-1B1F24?style=flat&logo=mdx&logoColor=white) | 글 안에 컴포넌트를 넣을 수 있어서 |
| Styling | ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white) | v4 엔진을 써보고 싶어서 (관련 글도 있다) |
| Graphics | ![Three.js](https://img.shields.io/badge/Three.js-000000?style=flat&logo=threedotjs&logoColor=white) | 대문 셰이더 |
| Package | ![pnpm](https://img.shields.io/badge/pnpm-F69220?style=flat&logo=pnpm&logoColor=white) | |
| Deploy | ![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white) | |

이 밖에 RSS, sitemap 을 붙였고, About 페이지의 GitHub 카드는 빌드할 때 GitHub API를 찔러서 만든다.

## 글쓰기 규칙

AI랑 같이 글을 다듬다 보니 내 말투가 자꾸 사라지더라..
그래서 [`STYLE.md`](./STYLE.md) 에 말투를 정리해 두고, 모든 글을 이 기준으로 맞춘다.

## 운영

의존성 보안 경고가 뜨면 바로 올려서 막는다.

- [#1](../../pull/1) `vite` 6.4.6 으로 올려 CVE-2026-140097 해결
- [#2](../../pull/2) `astro` 7.4.13 으로 올려 GHSA-26w7-cxv4-gfx2 해결

## 로컬에서 띄우기

```bash
pnpm install
pnpm dev
```

`.env.example` 을 복사해서 `.env` 를 만든다.

```
src/
├─ components/   # Hero(대문 인터랙션), GitHubCard
├─ content/blog/ # 글 (MDX)
├─ layouts/
├─ lib/          # 글 정렬, 고정 처리
└─ pages/        # 대문, 블로그, About, RSS
```
