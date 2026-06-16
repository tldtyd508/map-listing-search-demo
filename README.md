# Map Listing Search Demo

React 없이도 구조를 확인할 수 있는 지도 기반 매물 검색 데모입니다. 실제 프로젝트에서는 Kakao Map 또는 Naver Map SDK를 연결하고, 데이터 소스는 Google Sheets API 또는 별도 DB로 교체할 수 있습니다.

## Portfolio Summary

지도 화면과 매물 리스트를 함께 제공하는 부동산/입지 기반 검색 MVP 예시입니다. 구글 시트에 등록된 매물 데이터를 불러와 지도 마커, 리스트, 필터 UI에 자동 반영되는 구조를 가정했습니다.

- 업무 범위: 프론트엔드 개발, 지도 API 연동, 데이터 구조 설계
- 적용 분야: 중개/매칭 플랫폼, SaaS, 지도 기반 검색
- 포트폴리오 상세: [PORTFOLIO.md](./PORTFOLIO.md)

## 주요 기능

- 매물 리스트 렌더링
- 거래유형, 가격, 면적, 단지명 검색 필터
- 지도 마커 영역과 리스트 동기화 구조 예시
- iframe 삽입을 고려한 반응형 레이아웃

## 기술 스택

- HTML
- CSS
- JavaScript
- Google Sheets API 연동 확장 가능 구조

## 실행 방법

```bash
python3 -m http.server 5173
```

브라우저에서 `http://localhost:5173`으로 접속합니다.

## 실서비스 확장

- `sample-data/listings.json`을 Google Sheets API 응답으로 교체
- 지도 영역을 Kakao Map 또는 Naver Map SDK로 교체
- 마커 클러스터링, 커스텀 오버레이, iframe 리사이징 스크립트 추가
