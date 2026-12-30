# 통합 매뉴얼

Google Drive에 원본 파일을 두고, 이 사이트에서 게시글처럼 찾아 여는 작은 매뉴얼 목록입니다. 검색은 제목, 설명, 주제, 키워드에 적용됩니다.

## 문서 추가하기

1. 문서 파일을 Google Drive에 업로드합니다.
2. 공유 권한을 확인하고 파일 링크를 복사합니다. 내부 자료라면 조직 계정만 접근할 수 있게 설정하세요.
3. `manuals.js`의 배열에 문서 정보를 추가합니다.
4. 변경 내용을 GitHub 저장소에 올리면 Pages 배포가 자동으로 실행됩니다.

```js
window.MANUALS = [
  {
    title: '새로운 구성원 안내',
    description: '계정과 기본 업무 환경을 준비하는 방법',
    category: '업무 시작',
    tags: ['계정', '온보딩'],
    updated: '2026.12',
    format: 'PDF',
    url: 'https://drive.google.com/file/d/파일ID/view'
  }
];
```

문서별 `url`은 공유 권한을 가진 사용자에게만 열립니다. Drive 공유 설정에 따라 Google 로그인이 필요할 수 있습니다.

운영진 공지 목록과 상세 내용은 `notices.js`에서 수정할 수 있습니다. 현재 공지 문구는 화면 확인용 테스트 내용입니다.

## GitHub Pages 배포

`.github/workflows/pages.yml`이 `main` 브랜치에 push될 때 사이트를 배포합니다. 저장소 Settings의 Pages에서 배포 소스를 `GitHub Actions`로 선택해야 합니다. GitHub Actions가 활성화되어 있어야 합니다.

사이트 주소는 [https://hyunjaegit.github.io/test/](https://hyunjaegit.github.io/test/)입니다. 첫 배포가 완료된 뒤 접속할 수 있습니다.
