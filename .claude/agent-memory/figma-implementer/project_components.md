---
name: 구현된 UI 컴포넌트 현황
description: src/components/ui/ 아래 구현 완료된 컴포넌트 목록과 주요 Props 요약
type: project
---

## Button — 구현 완료 (2026-05-11)

경로: `src/components/ui/Button/`
파일 4종: `Button.tsx`, `Button.stories.tsx`, `Button.test.tsx`, `index.ts`

### Props

- `variant`: `"filled" | "outlined" | "ghost" | "danger"` (기본: `"filled"`)
- `size`: `"giant" | "lg" | "md" | "sm"` (기본: `"md"`)
- `leftIcon` / `rightIcon`: `ReactNode`
- `fullWidth`: boolean
- `disabled`: boolean

### 사용 토큰

- 배경: `--color-surface-accent`, `--color-surface-active`, `--color-surface-pressed`, `--color-surface-grey`
- 텍스트: `--color-text-primary-black`, `--color-text-accent`, `--color-text-error`, `--color-text-disabled`
- 테두리: `--color-border-default`
- 스페이싱: `--spacing-xxs`, `--spacing-xs`, `--spacing-sm`, `--spacing-md`, `--spacing-lg`, `--spacing-xl`
- 반경: `--radius-xs`, `--radius-sm`
- 타이포: `--text-btn-medium-size/weight`, `--text-btn-small-size/weight/line-height/letter-spacing`

### 주의사항

- 버튼 height 값(56px/52px/44px/32px)은 토큰 미정의로 인해 하드코딩. 향후 `--size-btn-*` 토큰 추가 권장.
- hover/pressed 상태는 JS state(onMouseEnter/onMouseDown)로 처리 (CSS inline style 방식의 한계).

**Why:** Figma URL `node-id=2083:5752` 요청으로 구현. 기존 파일(Button.tsx만 존재)을 확장하여 `giant` 사이즈 추가.
**How to apply:** Button이 이미 있으면 새로 만들지 말고 이 컴포넌트를 재사용할 것.

---

## Slider — 구현 완료 (2026-05-11)

경로: `src/components/ui/Slider/`
파일 4종: `Slider.tsx`, `Slider.stories.tsx`, `Slider.test.tsx`, `index.ts`
Figma node: `2083:5752`

### Props

- `value?: number` — controlled 현재 값
- `defaultValue?: number` — uncontrolled 초기값 (기본: 0)
- `min?: number` — 최솟값 (기본: 0)
- `max?: number` — 최댓값 (기본: 100)
- `step?: number` — 스텝 단위 (기본: 1)
- `disabled?: boolean`
- `showValue?: boolean` — 값 레이블 표시
- `label?: string` — 접근성 레이블 겸 시각적 레이블
- `onChange?: (value: number) => void`
- `className?: string`

### 사용 토큰

- 트랙 fill/thumb 배경: `--color-surface-accent`, `--color-border-disabled`
- 트랙 배경: `--color-border-default`
- 값 텍스트: `--color-text-accent`, `--color-text-disabled`
- 레이블 텍스트: `--color-text-primary-black`
- 그림자: `--shadow-small`
- 반경: `--radius-full`
- 간격: `--spacing-xxs`

### 주의사항

- thumb 크기(20px), track 두께(4px)는 구조적 치수로 토큰 미정의 — 하드코딩 불가피.
- `calc(${percentage}% - 10px)`: thumb 반지름(10px) offset 계산이므로 하드코딩 허용.
- hover/focus 링 스타일은 native range input의 opacity:0 방식으로 OS 기본 focus-visible에 위임.

**How to apply:** Slider가 이미 있으면 재사용. controlled/uncontrolled 모두 지원.

---

## Icon — 구현 완료 (2026-05-11)

경로: `src/components/ui/Icon/`
파일 4종: `Icon.tsx`, `Icon.stories.tsx`, `Icon.test.tsx`, `index.ts`
Figma node: `2111:5743`

### Props

- `name: IconName` — 필수. 40종 아이콘 유니온 타입
- `size?: "sm" | "lg"` — sm=16px(`--spacing-lg`), lg=24px(`--spacing-xl`) (기본: `"lg"`)
- `label?: string` — 접근성 aria-label. 없으면 aria-hidden 처리
- `className?: string`
- `style?: React.CSSProperties`

### 지원 아이콘 (40종)

search, close, heart, heart-filled, play, pause, next, prev, volume, volume-off,
shuffle, repeat, menu, home, library, chart, download, share, more,
arrow-left, arrow-right, arrow-up, arrow-down, check, plus, minus,
star, star-filled, bell, settings, user, lock, unlock, eye, eye-off,
edit, trash, info, warning, error, success

### 사용 토큰

- 크기: `--spacing-lg`(16px=sm), `--spacing-xl`(24px=lg)
- SVG 색상: `currentColor` 상속 (부모 color 토큰으로 제어)

### 주의사항

- SVG는 `currentColor`로 색상 상속 — 부모에서 `color: var(--color-*)` 설정으로 제어
- `React.cloneElement<React.SVGProps<SVGSVGElement>>` 타입 명시 필요 (TypeScript 오류 방지)

**How to apply:** 아이콘이 필요한 컴포넌트에서 `import { Icon } from "../Icon"` 후 `name` prop으로 선택.
