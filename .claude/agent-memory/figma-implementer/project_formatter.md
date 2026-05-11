---
name: 프로젝트 자동 포매터 동작
description: 파일 저장 시 PostToolUse 훅이 자동 포매터를 실행하여 코드 스타일(따옴표, 세미콜론, import 등)을 변경함. 추가로 타입도 수정하는 경우가 있음.
type: project
---

파일 Write/Edit 후 PostToolUse 훅이 Prettier 등 포매터를 자동 실행한다.

**Why:** 프로젝트에 자동 포맷 훅이 설정되어 있음.

**How to apply:**

- 파일 작성 후 Edit를 이어서 할 때는 반드시 Read로 현재 상태를 다시 확인할 것.
- 포매터가 타입 값을 추가하는 경우(예: `giant` size)가 있으므로, 컴포넌트 타입과 stories/test가 자동으로 동기화되는 경우를 주시할 것.
- `border: none` → 포매터가 제거할 수 있으므로 baseStyle의 border 처리에 주의.
