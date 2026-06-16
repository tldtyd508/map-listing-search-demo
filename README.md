# Map Listing Search Demo

지도 화면과 매물 리스트를 함께 제공하는 부동산/입지 기반 검색 MVP 데모입니다. 매물 데이터, 필터 UI, 지도 마커 영역, 리스트 동기화 구조를 정적 프론트엔드로 구현했습니다.

![Map Listing Search Demo screenshot](./docs/screenshot.png)

## Portfolio Summary

- 업무 범위: 프론트엔드 개발, 지도 API 연동 구조, 데이터 스키마 설계, 검색/필터 UI
- 적용 분야: 부동산 플랫폼, 입지 검색, 매칭 서비스, 지도 기반 SaaS
- 포트폴리오 상세: [PORTFOLIO.md](./PORTFOLIO.md)

## 문제 상황

부동산이나 입지 기반 서비스는 리스트만으로는 위치 판단이 어렵고, 지도만으로는 조건 비교가 불편합니다. 이 데모는 구글 시트에 등록된 매물 데이터를 지도 마커와 리스트에 함께 반영하는 MVP 상황을 가정했습니다.

## 주요 기능

- 매물 리스트 렌더링
- 거래유형, 가격, 면적, 단지명 검색 필터
- 지도 마커 영역과 리스트 동기화 구조
- 매물 요약 카드와 상태 표시
- iframe 삽입을 고려한 반응형 레이아웃

## 기술 스택

- HTML
- CSS
- JavaScript
- Kakao Map/Naver Map SDK 확장 가능 구조
- Google Sheets API 연동 가능 구조

## 실행 방법

```bash
python3 -m http.server 5173
```

브라우저에서 `http://localhost:5173`으로 접속합니다.

## 실서비스 확장 방향

- `sample-data/listings.json`을 Google Sheets API 응답으로 교체
- Kakao Map 또는 Naver Map SDK 적용
- 마커 클러스터링과 커스텀 오버레이 추가
- 상담 버튼, 상세페이지 이동, 카카오톡 문의 연결
