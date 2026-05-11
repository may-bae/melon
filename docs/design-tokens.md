# 디자인 토큰 매핑 테이블

> Figma 변수명 ↔ CSS custom property 매핑.
> 소스: `figma.com/design/5M1LvWsBc0k5w9PoV10zq0` (node 8:21961, Tokens 섹션)
> Claude Code가 Figma 구현 시 이 문서를 참조합니다.

## 네이밍 규칙

| 규칙                            | 예시                                          |
| ------------------------------- | --------------------------------------------- |
| Figma `/` → CSS `-`             | `Primary/500` → `--color-primary-500`         |
| Semantic은 Primitive var() 참조 | `Surface/accent` → `var(--color-primary-500)` |
| 절대 하드코딩 금지              | `#00cd3c` ❌ → `var(--color-primary-500)` ✅  |

---

## 색상 — Primitives

### Primary (Melon Green)

| Figma 변수명 | CSS Property          | 값        |
| ------------ | --------------------- | --------- |
| Primary/900  | `--color-primary-900` | `#003d12` |
| Primary/800  | `--color-primary-800` | `#005c1c` |
| Primary/700  | `--color-primary-700` | `#007a26` |
| Primary/600  | `--color-primary-600` | `#009930` |
| Primary/500  | `--color-primary-500` | `#00cd3c` |
| Primary/400  | `--color-primary-400` | `#33d966` |
| Primary/300  | `--color-primary-300` | `#66e690` |
| Primary/200  | `--color-primary-200` | `#99f2ba` |
| Primary/100  | `--color-primary-100` | `#ccfae5` |
| Primary/50   | `--color-primary-50`  | `#e5fdf2` |

### Grey

| Figma 변수명 | CSS Property       | 값        |
| ------------ | ------------------ | --------- |
| Grey/900     | `--color-grey-900` | `#1a1a1a` |
| Grey/800     | `--color-grey-800` | `#333333` |
| Grey/700     | `--color-grey-700` | `#505050` |
| Grey/600     | `--color-grey-600` | `#666666` |
| Grey/500     | `--color-grey-500` | `#888888` |
| Grey/400     | `--color-grey-400` | `#999999` |
| Grey/300     | `--color-grey-300` | `#bbbbbb` |
| Grey/200     | `--color-grey-200` | `#dddddd` |
| Grey/100     | `--color-grey-100` | `#f2f2f2` |
| Grey/50      | `--color-grey-50`  | `#f9f9f9` |

### Red

| Figma 변수명 | CSS Property      | 값        |
| ------------ | ----------------- | --------- |
| Red/900      | `--color-red-900` | `#4d0008` |
| Red/800      | `--color-red-800` | `#801020` |
| Red/700      | `--color-red-700` | `#aa2535` |
| Red/600      | `--color-red-600` | `#d94c5e` |
| Red/500      | `--color-red-500` | `#ff9295` |
| Red/400      | `--color-red-400` | `#ffa8ab` |
| Red/300      | `--color-red-300` | `#ffbfc1` |
| Red/200      | `--color-red-200` | `#ffd5d6` |
| Red/100      | `--color-red-100` | `#ffeaeb` |
| Red/50       | `--color-red-50`  | `#fff5f5` |

### Green

| Figma 변수명 | CSS Property        | 값        |
| ------------ | ------------------- | --------- |
| Green/900    | `--color-green-900` | `#1c2707` |
| Green/800    | `--color-green-800` | `#374d0d` |
| Green/700    | `--color-green-700` | `#537414` |
| Green/600    | `--color-green-600` | `#6e9a1a` |
| Green/500    | `--color-green-500` | `#8ac121` |
| Green/400    | `--color-green-400` | `#9cca42` |
| Green/300    | `--color-green-300` | `#add464` |
| Green/200    | `--color-green-200` | `#c4e090` |
| Green/100    | `--color-green-100` | `#e2efc7` |
| Green/50     | `--color-green-50`  | `#f3f9e9` |

### Blue

| Figma 변수명 | CSS Property       | 값        |
| ------------ | ------------------ | --------- |
| Blue/900     | `--color-blue-900` | `#001a33` |
| Blue/800     | `--color-blue-800` | `#003a6b` |
| Blue/700     | `--color-blue-700` | `#0058b3` |
| Blue/600     | `--color-blue-600` | `#0078d7` |
| Blue/500     | `--color-blue-500` | `#00a1f1` |
| Blue/400     | `--color-blue-400` | `#33b5e5` |
| Blue/300     | `--color-blue-300` | `#66c9e8` |
| Blue/200     | `--color-blue-200` | `#99e6f2` |
| Blue/100     | `--color-blue-100` | `#ccf0ff` |
| Blue/50      | `--color-blue-50`  | `#e6f7ff` |

### Yellow

| Figma 변수명 | CSS Property         | 값        |
| ------------ | -------------------- | --------- |
| Yellow/900   | `--color-yellow-900` | `#3a2a00` |
| Yellow/800   | `--color-yellow-800` | `#6b4a00` |
| Yellow/700   | `--color-yellow-700` | `#a65a00` |
| Yellow/600   | `--color-yellow-600` | `#d97700` |
| Yellow/500   | `--color-yellow-500` | `#f2c94c` |
| Yellow/400   | `--color-yellow-400` | `#f7d96b` |
| Yellow/300   | `--color-yellow-300` | `#fbe88b` |
| Yellow/200   | `--color-yellow-200` | `#fde9a8` |
| Yellow/100   | `--color-yellow-100` | `#ffe7b8` |
| Yellow/50    | `--color-yellow-50`  | `#fff7d6` |

### White (Opacity Scale)

| Figma 변수명     | CSS Property        | 값          |
| ---------------- | ------------------- | ----------- |
| White/White 100% | `--color-white-100` | `#ffffff`   |
| White/White 90%  | `--color-white-90`  | `#ffffffe5` |
| White/White 80%  | `--color-white-80`  | `#ffffffcc` |
| White/White 70%  | `--color-white-70`  | `#ffffffb2` |
| White/White 60%  | `--color-white-60`  | `#ffffff99` |
| White/White 50%  | `--color-white-50`  | `#ffffff80` |
| White/White 40%  | `--color-white-40`  | `#ffffff66` |
| White/White 30%  | `--color-white-30`  | `#ffffff4d` |
| White/White 20%  | `--color-white-20`  | `#ffffff33` |
| White/White 10%  | `--color-white-10`  | `#ffffff1a` |

### Black (Opacity Scale)

| Figma 변수명     | CSS Property        | 값          |
| ---------------- | ------------------- | ----------- |
| Black/Black 100% | `--color-black-100` | `#000000`   |
| Black/Black 90%  | `--color-black-90`  | `#000000e5` |
| Black/Black 80%  | `--color-black-80`  | `#000000cc` |
| Black/Black 70%  | `--color-black-70`  | `#000000b2` |
| Black/Black 60%  | `--color-black-60`  | `#00000099` |
| Black/Black 50%  | `--color-black-50`  | `#00000080` |
| Black/Black 40%  | `--color-black-40`  | `#00000066` |
| Black/Black 30%  | `--color-black-30`  | `#0000004d` |
| Black/Black 20%  | `--color-black-20`  | `#00000033` |
| Black/Black 10%  | `--color-black-10`  | `#0000001a` |

---

## 색상 — Semantics

### Surface

| Figma 변수명       | CSS Property                 | Primitive 참조        | 값        |
| ------------------ | ---------------------------- | --------------------- | --------- |
| Surface/white      | `--color-surface-white`      | `--color-white-100`   | `#ffffff` |
| Surface/grey       | `--color-surface-grey`       | `--color-grey-100`    | `#f2f2f2` |
| Surface/light grey | `--color-surface-light-grey` | `--color-grey-50`     | `#f9f9f9` |
| Surface/accent     | `--color-surface-accent`     | `--color-primary-500` | `#00cd3c` |
| Surface/black      | `--color-surface-black`      | `--color-black-100`   | `#000000` |
| Surface/active     | `--color-surface-active`     | `--color-primary-600` | `#009930` |
| Surface/pressed    | `--color-surface-pressed`    | `--color-primary-700` | `#007a26` |
| Surface/secondary  | `--color-surface-secondary`  | `--color-green-500`   | `#8ac121` |

### Text

| Figma 변수명             | CSS Property                       | Primitive 참조        | 값          |
| ------------------------ | ---------------------------------- | --------------------- | ----------- |
| Text/primary-black       | `--color-text-primary-black`       | `--color-black-100`   | `#000000`   |
| Text/primary-white       | `--color-text-primary-white`       | `--color-white-100`   | `#ffffff`   |
| Text/secondary-dark-grey | `--color-text-secondary-dark-grey` | `--color-grey-700`    | `#505050`   |
| Text/secondary-white     | `--color-text-secondary-white`     | `--color-white-20`    | `#ffffff33` |
| Text/secondary           | `--color-text-secondary`           | `--color-green-500`   | `#8ac121`   |
| Text/disabled            | `--color-text-disabled`            | `--color-grey-400`    | `#999999`   |
| Text/accent              | `--color-text-accent`              | `--color-primary-500` | `#00cd3c`   |
| Text/grey                | `--color-text-grey`                | `--color-grey-600`    | `#666666`   |
| Text/light-grey          | `--color-text-light-grey`          | `--color-grey-300`    | `#bbbbbb`   |
| Text/success             | `--color-text-success`             | `--color-primary-500` | `#00cd3c`   |
| Text/info                | `--color-text-info`                | `--color-blue-500`    | `#00a1f1`   |
| Text/warning             | `--color-text-warning`             | `--color-yellow-500`  | `#f2c94c`   |
| Text/error               | `--color-text-error`               | `--color-red-500`     | `#ff9295`   |

### Icon

| Figma 변수명    | CSS Property              | Primitive 참조        | 값        |
| --------------- | ------------------------- | --------------------- | --------- |
| Icon/white      | `--color-icon-white`      | `--color-white-100`   | `#ffffff` |
| Icon/black      | `--color-icon-black`      | `--color-black-100`   | `#000000` |
| Icon/accent     | `--color-icon-accent`     | `--color-primary-500` | `#00cd3c` |
| Icon/grey       | `--color-icon-grey`       | `--color-grey-600`    | `#666666` |
| Icon/light-grey | `--color-icon-light-grey` | `--color-grey-300`    | `#bbbbbb` |
| Icon/success    | `--color-icon-success`    | `--color-primary-500` | `#00cd3c` |
| Icon/info       | `--color-icon-info`       | `--color-blue-500`    | `#00a1f1` |
| Icon/warning    | `--color-icon-warning`    | `--color-yellow-500`  | `#f2c94c` |
| Icon/error      | `--color-icon-error`      | `--color-red-500`     | `#ff9295` |
| Icon/secondary  | `--color-icon-secondary`  | `--color-green-500`   | `#8ac121` |
| Icon/disabled   | `--color-icon-disabled`   | `--color-grey-400`    | `#999999` |

### Border / Stroke

| Figma 변수명     | CSS Property               | Primitive 참조        | 값        |
| ---------------- | -------------------------- | --------------------- | --------- |
| Border/default   | `--color-border-default`   | `--color-grey-200`    | `#dddddd` |
| Border/divider   | `--color-border-divider`   | `--color-grey-100`    | `#f2f2f2` |
| Border/accent    | `--color-border-accent`    | `--color-primary-500` | `#00cd3c` |
| Border/focused   | `--color-border-focused`   | `--color-primary-800` | `#005c1c` |
| Border/secondary | `--color-border-secondary` | `--color-green-500`   | `#8ac121` |
| Border/grey      | `--color-border-grey`      | `--color-grey-600`    | `#666666` |
| Border/disabled  | `--color-border-disabled`  | `--color-grey-400`    | `#999999` |

---

## 스페이싱

| Figma 변수명        | CSS Property    | 값     |
| ------------------- | --------------- | ------ |
| Spacing/spacing-xxs | `--spacing-xxs` | `4px`  |
| Spacing/spacing-xs  | `--spacing-xs`  | `8px`  |
| Spacing/spacing-sm  | `--spacing-sm`  | `12px` |
| Spacing/spacing-md  | `--spacing-md`  | `16px` |
| Spacing/spacing-lg  | `--spacing-lg`  | `20px` |
| Spacing/spacing-xl  | `--spacing-xl`  | `24px` |
| Spacing/spacing-2xl | `--spacing-2xl` | `32px` |
| Spacing/spacing-3xl | `--spacing-3xl` | `40px` |

---

## Border Radius

| Figma 변수명       | CSS Property    | 값     |
| ------------------ | --------------- | ------ |
| Radius/radius-none | `--radius-none` | `0px`  |
| Radius/radius-xxs  | `--radius-xxs`  | `2px`  |
| Radius/radius-xs   | `--radius-xs`   | `4px`  |
| Radius/radius-sm   | `--radius-sm`   | `8px`  |
| Radius/radius-lg   | `--radius-lg`   | `16px` |

---

## Shadow

| Figma 변수명         | CSS Property      | 값                            |
| -------------------- | ----------------- | ----------------------------- |
| Shadow/shadow-small  | `--shadow-small`  | `0 2px 4px rgba(0,0,0,0.05)`  |
| Shadow/shadow-medium | `--shadow-medium` | `0 4px 12px rgba(0,0,0,0.08)` |
| Shadow/shadow-large  | `--shadow-large`  | `0 8px 24px rgba(0,0,0,0.12)` |

---

## 타이포그래피

### Primitive

| Figma 변수명       | CSS Property             | 값             |
| ------------------ | ------------------------ | -------------- |
| font family/Font 1 | `--font-family`          | `'Pretendard'` |
| font size/10       | `--font-size-10`         | `10px`         |
| font size/12       | `--font-size-12`         | `12px`         |
| font size/13       | `--font-size-13`         | `13px`         |
| font size/15       | `--font-size-15`         | `15px`         |
| font size/17       | `--font-size-17`         | `17px`         |
| font weight/400    | `--font-weight-regular`  | `400`          |
| font weight/600    | `--font-weight-semibold` | `600`          |
| font weight/700    | `--font-weight-bold`     | `700`          |

### Named Text Styles

| 스타일        | size | weight        | line-height | CSS Properties                                |
| ------------- | ---- | ------------- | ----------- | --------------------------------------------- |
| H1 Headline   | 17px | Bold(700)     | 28px        | `--text-h1-*`                                 |
| H2 Headline   | 15px | Bold(700)     | 18px        | `--text-h2-*`                                 |
| S1 Subtitle   | 15px | SemiBold(600) | 20px        | `--text-s1-*`                                 |
| B1 Body       | 13px | Bold(700)     | 20px        | `--text-b1-*`                                 |
| B2 Body       | 13px | Regular(400)  | 16px        | `--text-b2-*`                                 |
| B3 Body       | 12px | Bold(700)     | 16px        | `--text-b3-*`                                 |
| B4 Body       | 12px | Regular(400)  | 16px        | `--text-b4-*`                                 |
| C1 Caption    | 10px | Regular(400)  | 18px        | `--text-c1-*`                                 |
| C2 Caption    | 10px | SemiBold(600) | 13px        | `--text-c2-*`                                 |
| C3 Caption    | 10px | Regular(400)  | 13px        | `--text-c3-*`                                 |
| Button Medium | 14px | Regular(400)  | Auto        | `--text-btn-medium-*`                         |
| Button Small  | 10px | Regular(400)  | 18px        | `--text-btn-small-*` (letter-spacing: -0.5px) |

---

## Claude Code 사용 규칙

1. Figma MCP가 hex 색상 반환 → 위 테이블에서 찾아 `var(--color-*)` 사용
2. 매핑이 없는 hex → `/* ⚠️ 누락 토큰 */` 플래그 후 팀에 문의
3. Figma 숫자 스페이싱 → `var(--spacing-*)` 매핑
4. 텍스트 스타일 → `var(--text-{name}-size)` + `var(--text-{name}-weight)` + `var(--text-{name}-line-height)` 조합
5. Semantic 토큰 우선 사용, Primitive는 Semantic이 없을 때만 직접 사용
