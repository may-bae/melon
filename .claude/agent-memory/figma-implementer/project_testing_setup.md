---
name: 프로젝트 테스트 환경
description: 이 프로젝트에는 @testing-library/react 가 없고 Vitest만 설치되어 있음. DOM 렌더링 테스트는 Storybook play function으로 대체.
type: project
---

@testing-library/react 가 설치되어 있지 않다. package.json devDependencies에 없음.

**Why:** 프로젝트가 Vitest + Storybook play function 조합으로 테스트 전략을 구성했다. DOM 렌더링 통합 테스트는 Storybook interaction test(play function)로 처리.

**How to apply:** Button.test.tsx처럼 순수 타입/Props 레벨 유닛 테스트만 Vitest로 작성하고, 렌더링·클릭·접근성 검증은 `.stories.tsx`의 play function에서 `@storybook/test`의 `expect`, `within`, `userEvent`로 처리한다.
