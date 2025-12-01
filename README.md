# 조성현 포트폴리오 웹사이트

개인 포트폴리오 웹사이트입니다. 미니멀하고 현대적인 디자인으로 제작되었으며, 반응형 디자인과 다크모드를 지원합니다.

## 🚀 기능

- **반응형 디자인**: PC와 모바일에서 모두 최적화된 레이아웃
- **다크모드**: 라이트/다크 테마 전환 지원
- **부드러운 애니메이션**: 스크롤 시 요소들이 자연스럽게 나타나는 효과
- **SEO 최적화**: 메타 태그를 통한 검색 엔진 최적화
- **접근성**: 시맨틱 HTML과 ARIA 레이블 사용

## 📁 프로젝트 구조

```
test4/
├── index.html          # 메인 HTML 파일
├── styles.css          # 스타일시트
├── script.js           # JavaScript 기능
├── README.md           # 프로젝트 설명서
└── images/             # 이미지 폴더 (선택사항)
```

## 🛠️ 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: CSS Variables, Flexbox, Grid, 애니메이션
- **JavaScript (Vanilla)**: DOM 조작, Intersection Observer API
- **Google Fonts**: Inter 폰트 사용

## 🎨 주요 섹션

1. **Home**: Hero 섹션과 자기소개
2. **About**: 상세 소개, 경력 타임라인, 강점
3. **Projects**: 프로젝트 카드 형식으로 표시
4. **Skills**: 기술 스택을 카테고리별로 구분
5. **Contact**: 연락처 정보와 이메일 폼

## 📱 반응형 브레이크포인트

- **Desktop**: 1200px 이상
- **Tablet**: 768px - 1199px
- **Mobile**: 768px 미만

## 🌙 다크모드

다크모드는 로컬 스토리지에 저장되어 다음 방문 시에도 유지됩니다.

## 🚀 시작하기

1. 프로젝트를 클론하거나 다운로드합니다.
2. `index.html` 파일을 브라우저에서 엽니다.
3. 또는 로컬 서버를 실행합니다:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (http-server)
   npx http-server
   ```

## 📝 커스터마이징

### 색상 변경

`styles.css` 파일의 `:root` 변수를 수정하여 색상을 변경할 수 있습니다:

```css
:root {
    --accent-primary: #6366f1;
    --accent-secondary: #8b5cf6;
    /* ... */
}
```

### 프로젝트 추가

`index.html`의 Projects 섹션에 새로운 프로젝트 카드를 추가하세요:

```html
<div class="project-card reveal">
    <!-- 프로젝트 내용 -->
</div>
```

### 연락처 정보 수정

`index.html`의 Contact 섹션에서 연락처 정보를 수정하세요.

## 📄 라이선스

이 프로젝트는 개인 포트폴리오용으로 제작되었습니다.

## 👤 작성자

**조성현**
- 한국성서대학교 AI융합학부
- 전화: 010-4981-1040

---

Made with ❤️ by 조성현


