# AI 부족 재고 관리 어시스턴트 MVP

소형 리테일샵에서 품절되었거나 소량만 남은 상품을 이미지 업로드 기반으로 등록하고, AI 상품 매칭을 통해 보충이 필요한 상품 리스트를 자동으로 정리하는 개인 프로젝트입니다.

이 프로젝트의 첫 번째 목표는 POS 재고 시스템을 대체하는 것이 아니라, 매장에서 실제로 부족해진 상품을 빠르게 발견하고, 중복 없이 정리하며, 사장님이 보충 우선순위를 한눈에 확인할 수 있게 만드는 것입니다.

---

## 1. 프로젝트 목적

현재 매장에서는 직원이 부족 상품을 발견하면 사진을 찍어 단톡방에 공유하고, 사장님이 사진을 보고 직접 상품명을 판단합니다. 이 방식은 다음과 같은 문제가 있습니다.

- 같은 상품 사진이 여러 번 올라와 중복이 발생합니다.
- 상품명이 정리되지 않아 사장님이 직접 이미지를 보고 판단해야 합니다.
- 어떤 상품이 미보충 상태인지, 보충 완료되었는지 추적하기 어렵습니다.
- 반복적으로 부족해지는 상품을 데이터로 확인하기 어렵습니다.

본 프로젝트는 이 문제를 해결하기 위해 다음 흐름을 제공합니다.

```text
이미지 다중 업로드
→ AI 상품 매칭
→ 자동 등록 또는 후보 선택
→ 중복 병합
→ 부족 재고 리스트 생성
→ 보충 완료 처리
```

---

## 2. MVP 한 문장 정의

> 사용자가 부족 상품 이미지를 여러 장 업로드하면, 시스템이 상품 DB와 비교해 후보 상품을 보여주고, 사용자가 확정한 상품을 중복 없이 부족 재고 리스트에 등록하는 웹앱입니다.

---

## 3. 첫 번째 MVP 범위

### 포함 기능

- 상품 DB 관리
- 상품 기준 이미지 등록
- 이미지 다중 업로드
- 업로드 배치 관리
- AI 매칭 결과 저장
- Top 3~5 후보 상품 표시
- 매칭률 기준 자동 등록 / 후보 선택 / 확인 필요 분류
- 부족 재고 리스트 생성
- 같은 상품의 미보충 건 중복 병합
- 보충 완료 처리
- 상태 변경 이력 저장

### 제외 기능

첫 번째 MVP에서는 다음 기능을 제외합니다.

- 카메라 직접 촬영 기능
- POS 연동
- 자동 발주
- 고급 매출 분석 대시보드
- 날씨 데이터 연동
- 복잡한 수요 예측
- 모바일 앱스토어 배포용 네이티브 앱

---

## 4. 주요 사용자

| 사용자 | 역할 | 주요 기능 |
|---|---|---|
| 직원 | 부족 상품 발견 및 이미지 업로드 | 이미지 업로드, 후보 선택, 확인 필요 등록 |
| 사장님 | 보충 필요 상품 확인 및 처리 | 부족 리스트 확인, 보충 완료 처리, 상품 DB 관리 |
| 매니저 | 애매한 상품 검토 | 확인 필요 상품 검토, 상품 확정, 상태 변경 |

---

## 5. 추천 기술 스택

| 영역 | 기술 |
|---|---|
| Frontend | Next.js App Router |
| Backend | Next.js API Routes 또는 Server Actions |
| Database | Supabase Postgres |
| Auth | Supabase Auth |
| Storage | Supabase Storage |
| AI Matching | 초기: Fake AI Matching Service / 이후: Google Vision Product Search |
| Hosting | Vercel |
| Code Repository | GitHub |
| AI 개발 보조 | Codex |

---

## 6. 개발 전략

실제 상품 DB와 테스트 이미지는 추후 준비될 예정이므로, 초기 개발은 실제 AI API를 바로 연결하지 않습니다.

먼저 다음 구조로 개발합니다.

```text
실제 Google Vision API 연결 전
→ mock products
→ fakeAiMatchingService
→ 앱 흐름 검증
→ 토요일 실제 상품 데이터 반영
→ Google Vision Product Search 연동
```

AI 매칭 기능은 반드시 별도 모듈로 분리합니다.

```text
src/services/aiMatchingService.ts
src/services/fakeAiMatchingService.ts
src/services/googleVisionMatchingService.ts
```

이렇게 분리하면 초기에는 가짜 매칭 결과로 앱을 개발하고, 나중에 실제 Google Vision API만 교체할 수 있습니다.

---

## 7. 핵심 업무 흐름

### 7.1 이미지 업로드 흐름

1. 사용자가 `/upload` 화면에서 여러 장의 이미지를 선택합니다.
2. 시스템은 업로드 배치를 생성합니다.
3. 각 이미지는 `uploaded_images` 테이블에 저장됩니다.
4. 업로드된 이미지마다 AI 매칭이 실행됩니다.
5. 매칭 결과는 자동 등록, 후보 선택, 확인 필요로 분류됩니다.
6. 사용자는 후보 선택이 필요한 이미지를 검토합니다.
7. 확정된 상품은 부족 재고 리스트에 등록됩니다.

### 7.2 부족 건 등록 흐름

1. AI가 상품을 자동 확정하거나 사용자가 후보를 선택합니다.
2. 시스템은 해당 상품이 이미 미보충 상태인지 확인합니다.
3. 같은 상품이 이미 미보충 또는 보충 예정 상태라면 신규 건을 만들지 않고 기존 부족 건에 병합합니다.
4. 기존 건의 `count`, `last_detected_at` 값을 갱신합니다.
5. 기존 건이 없다면 새로운 부족 건을 생성합니다.

### 7.3 보충 처리 흐름

1. 사장님은 `/shortages` 화면에서 현재 부족 상품을 확인합니다.
2. 상품별 상태, 등록 횟수, 마지막 등록 시간을 확인합니다.
3. 보충이 완료된 상품을 선택합니다.
4. 시스템은 해당 부족 건의 상태를 `restocked`로 변경합니다.
5. 처리 이력은 `replenishment_actions`에 저장됩니다.

---

## 8. AI 매칭 정책

| 매칭률 | 처리 방식 | 설명 |
|---:|---|---|
| 90% 이상 | 자동 등록 | 사용자의 추가 선택 없이 부족 리스트에 등록 |
| 70% 이상 90% 미만 | 후보 선택 | Top 3~5 후보를 보여주고 사용자가 선택 |
| 70% 미만 | 확인 필요 | 상품명이 불확실하므로 관리자 검토 필요 |
| 후보 없음 | 신규 상품 후보 | 상품 DB에 없는 상품일 가능성으로 저장 |

---

## 9. 주요 데이터 모델

### 9.1 products

상품 마스터 DB입니다.

| 필드 | 설명 |
|---|---|
| id | 상품 고유 ID |
| name | 상품명 |
| category | 상품군 |
| option_text | 색상, 크기 등 옵션 |
| price | 판매가 |
| display_location | 진열 위치 |
| sales_status | 판매 상태 |
| low_stock_threshold | 소량 기준 |
| is_priority | 핵심 상품 여부 |
| created_at | 생성일 |
| updated_at | 수정일 |

### 9.2 product_images

상품 기준 이미지입니다.

| 필드 | 설명 |
|---|---|
| id | 이미지 고유 ID |
| product_id | 연결된 상품 ID |
| image_url | 이미지 URL |
| image_type | main, side, detail, shelf 등 |
| created_at | 생성일 |

### 9.3 upload_batches

사용자가 여러 이미지를 한 번에 업로드한 묶음입니다.

| 필드 | 설명 |
|---|---|
| id | 배치 ID |
| uploaded_by | 업로드한 사용자 ID |
| status | pending, processing, completed, failed |
| created_at | 생성일 |

### 9.4 uploaded_images

사용자가 업로드한 부족 상품 이미지입니다.

| 필드 | 설명 |
|---|---|
| id | 업로드 이미지 ID |
| batch_id | 업로드 배치 ID |
| image_url | 이미지 URL |
| status | pending, matched, review_required, failed |
| created_at | 생성일 |

### 9.5 ai_match_results

AI 매칭 결과입니다.

| 필드 | 설명 |
|---|---|
| id | 매칭 결과 ID |
| uploaded_image_id | 업로드 이미지 ID |
| top_score | 가장 높은 매칭 점수 |
| decision_type | auto_registered, candidate_required, manual_review_required |
| selected_product_id | 최종 선택된 상품 ID |
| created_at | 생성일 |

### 9.6 match_candidates

AI가 추천한 후보 상품 목록입니다.

| 필드 | 설명 |
|---|---|
| id | 후보 ID |
| ai_match_result_id | AI 매칭 결과 ID |
| product_id | 후보 상품 ID |
| score | 매칭 점수 |
| rank | 후보 순위 |
| created_at | 생성일 |

### 9.7 stock_shortages

부족 상품 리스트입니다.

| 필드 | 설명 |
|---|---|
| id | 부족 건 ID |
| product_id | 상품 ID |
| stock_status | out_of_stock, low_stock, needs_review |
| process_status | unresolved, planned, restocked, unavailable |
| first_detected_at | 최초 부족 등록 시간 |
| last_detected_at | 마지막 부족 등록 시간 |
| count | 중복 등록 횟수 |
| priority_score | 우선순위 점수 |
| created_at | 생성일 |
| updated_at | 수정일 |

### 9.8 replenishment_actions

보충 처리 이력입니다.

| 필드 | 설명 |
|---|---|
| id | 이력 ID |
| shortage_id | 부족 건 ID |
| action_type | planned, restocked, unavailable, reverted |
| memo | 메모 |
| handled_by | 처리한 사용자 ID |
| created_at | 생성일 |

---

## 10. 주요 화면

| 경로 | 화면 | 설명 |
|---|---|---|
| `/` | 홈 | 오늘의 부족 현황 요약 |
| `/products` | 상품 DB 관리 | 상품 등록, 수정, 이미지 관리 |
| `/upload` | 이미지 업로드 | 여러 장 이미지 업로드 |
| `/review` | 후보 선택 | AI 후보 상품 확인 및 선택 |
| `/shortages` | 부족 재고 리스트 | 미보충 상품 확인 및 보충 완료 처리 |
| `/settings` | 설정 | 매칭 임계값, 사용자 권한 등 설정 |

---

## 11. 초기 폴더 구조 제안

```text
src/
  app/
    page.tsx
    products/
      page.tsx
    upload/
      page.tsx
    review/
      page.tsx
    shortages/
      page.tsx
    settings/
      page.tsx
    api/
      upload-batch/
        route.ts
      analyze-batch/
        route.ts
      shortages/
        route.ts
  components/
    ProductCard.tsx
    UploadDropzone.tsx
    MatchCandidateCard.tsx
    ShortageTable.tsx
    StatusBadge.tsx
  lib/
    supabaseClient.ts
    constants.ts
  services/
    aiMatchingService.ts
    fakeAiMatchingService.ts
    googleVisionMatchingService.ts
    shortageService.ts
  types/
    product.ts
    shortage.ts
    aiMatch.ts
supabase/
  schema.sql
  seed.sql
README.md
AGENTS.md
```

---

## 12. 개발 우선순위

### Phase 1. 프로젝트 뼈대

- Next.js 프로젝트 생성
- Supabase 연결
- README.md 작성
- AGENTS.md 작성
- 기본 라우팅 생성

### Phase 2. DB와 Mock Data

- Supabase SQL schema 작성
- mock products seed data 작성
- 상품 목록 화면 생성

### Phase 3. 이미지 업로드 흐름

- 이미지 다중 업로드 UI 생성
- Supabase Storage 업로드 연결
- upload_batches, uploaded_images 저장

### Phase 4. Fake AI Matching

- fakeAiMatchingService 작성
- 임의 후보 상품 Top 3 반환
- 자동 등록 / 후보 선택 / 확인 필요 분류

### Phase 5. 부족 리스트

- 후보 선택 후 부족 건 생성
- 같은 상품 미보충 건 중복 병합
- 부족 재고 리스트 화면 구현
- 보충 완료 처리 구현

### Phase 6. 실제 AI 연동

- Google Vision Product Search 연동
- 상품 reference image 등록
- 실제 이미지 매칭 결과 저장
- 정확도 검증

---

## 13. Codex 작업 방식

Codex에게 한 번에 전체 앱을 만들라고 지시하지 않습니다.

나쁜 예시:

```text
전체 서비스를 만들어줘.
```

좋은 예시:

```text
Supabase schema.sql을 먼저 작성해줘.
products, product_images, upload_batches, uploaded_images, ai_match_results, match_candidates, stock_shortages, replenishment_actions 테이블이 필요해.
상태값과 관계, 인덱스도 포함해줘.
```

또는:

```text
fakeAiMatchingService를 만들어줘.
입력은 uploaded_image_id와 image_url이고, 출력은 decision_type, top_score, candidates 배열이야.
현재는 mock products 중에서 임의로 Top 3 후보를 반환하게 해줘.
```

---

## 14. 첫 번째 Codex 지시문

프로젝트를 처음 시작할 때는 아래 지시문을 사용합니다.

```text
Next.js + Supabase 기반으로 이미지 업로드형 부족 재고 관리 MVP의 초기 프로젝트를 만들어줘.

아직 실제 상품 데이터와 Google Vision API는 없으므로 mock products와 fakeAiMatchingService를 사용해줘.

먼저 다음을 생성해줘:
1. README.md
2. AGENTS.md
3. Supabase SQL schema
4. mock seed data
5. 기본 페이지 구조
   - /products
   - /upload
   - /review
   - /shortages
6. fakeAiMatchingService 모듈
7. 부족 건 중복 병합 로직 초안

코드를 만들기 전에 전체 파일 구조와 구현 순서를 먼저 제안해줘.
```

---

## 15. 토요일 실제 데이터 준비 체크리스트

토요일에 실제 상품 데이터를 준비할 때는 아래 항목을 수집합니다.

### 상품 DB

- 상품명
- 상품군
- 옵션
- 가격
- 판매 상태
- 진열 위치
- 대표 이미지
- 추가 이미지
- 소량 기준
- 핵심 상품 여부

### 이미지 데이터

상품별로 다음 이미지를 준비합니다.

| 이미지 종류 | 권장 수량 |
|---|---:|
| 대표 이미지 | 1장 |
| 다른 각도 이미지 | 1~3장 |
| 실제 업로드 테스트 이미지 | 2~5장 |

### 우선 등록 상품

처음에는 전체 상품을 등록하지 않고 다음 기준의 상품부터 등록합니다.

- 자주 품절되는 상품
- 유사 상품이 많은 상품
- 색상 옵션이 많은 상품
- 가격이 같아 혼동되기 쉬운 상품
- 사장님이 자주 확인하는 핵심 상품

---

## 16. 중요한 설계 원칙

1. 실제 AI API는 나중에 붙인다.
2. 먼저 앱 흐름을 fake service로 검증한다.
3. 상품 DB는 처음부터 완벽하게 만들지 않는다.
4. 자주 품절되는 핵심 상품부터 등록한다.
5. 같은 상품의 미보충 건은 중복 생성하지 않는다.
6. 모든 상태 변경은 이력으로 남긴다.
7. 직원이 많이 입력하지 않아도 되는 구조로 만든다.
8. 사장님 화면은 상품명 기준으로 정리한다.

---

## 17. 현재 프로젝트 상태

- [ ] Next.js 프로젝트 생성
- [ ] Supabase 프로젝트 생성
- [ ] DB schema 작성
- [ ] mock seed data 작성
- [ ] 상품 목록 화면 생성
- [ ] 이미지 업로드 화면 생성
- [ ] fake AI matching service 작성
- [ ] 후보 선택 화면 생성
- [ ] 부족 재고 리스트 생성
- [ ] 보충 완료 처리 구현
- [ ] 실제 상품 데이터 반영
- [ ] Google Vision Product Search 연동

---

## 18. 최종 목표

이 프로젝트의 최종 목표는 매장 직원이 부족 상품을 빠르게 업로드하고, 사장님이 중복 없이 정리된 부족 상품 리스트를 확인하여 보충 우선순위를 빠르게 판단할 수 있도록 돕는 것입니다.

첫 번째 버전은 완벽한 자동화보다 다음을 검증하는 데 집중합니다.

- 이미지 업로드 흐름이 실제로 편한가?
- 상품 후보 선택이 수동 상품명 판단보다 빠른가?
- 중복 부족 건이 잘 병합되는가?
- 사장님이 보충할 상품을 빠르게 확인할 수 있는가?
- 실제 상품 DB를 넣었을 때 AI 매칭 정확도가 개선될 수 있는가?

---

## 19. License

개인 프로젝트용으로 시작합니다. 추후 외부 공개 또는 상업화 시 라이선스를 별도로 결정합니다.
