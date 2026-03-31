# 🌙 불면증 자가진단 (Insomnia Severity Index) 앱

> **"오늘 밤, 당신은 평안한가요?"**  
> 모바일과 웹에서 간편하게 불면증 심각도를 체크할 수 있는 세련된 웹 앱입니다.

---

## ✨ 주요 기능

- **심플하고 우아한 UI**: 밤과 낮 언제든지 눈이 편안한 **다크/라이트 모드**를 지원합니다.
- **정밀한 12문항 진단**: 불면증 심각도 지수(ISI)를 기반으로 고안된 문항으로 나의 상태를 정확히 파악합니다.
- **인터랙티브 결과**: 내 점수를 도넛 차트와 함께 시각적으로 확인하고, 결과별 맞춤 가이드를 제공받습니다.
- **부드러운 사용자 경험**: Framer Motion을 활용한 우아한 화면 전환과 애니메이션이 적용되어 있습니다.
- **커뮤니티 소통**: 결과 페이지 하단에 Giscus(GitHub Discussion)를 연동하여 다른 사용자들과 후기를 나눌 수 있도록 설계되었습니다.

## 🛠️ 기술 스택

- **Framework**: [React](https://reactjs.org/) (with [Vite](https://vitejs.dev/))
- **Styling**: Vanilla CSS (CSS Variables for Themes)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Data Visualization**: [Chart.js](https://www.chartjs.org/) & [react-chartjs-2](https://react-chartjs-2.js.org/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)

## 🚀 시작하기

### 1. 프로젝트 클론
```bash
git clone https://github.com/your-username/insomnia-tester-app.git
cd insomnia-tester-app
```

### 2. 패키지 설치
```bash
npm install
```

### 3. 로컬 개발 서버 실행
```bash
npm run dev
```

## 📂 폴더 구조

```text
.
├── public/              # 이미지, 파비콘 등 정적 자산
├── src/
│   ├── App.jsx          # 메인 로직, 질문 시스템 및 결과 페이지
│   ├── App.css          # 앱 전용 스타일 (레이아웃, 컴포넌트)
│   ├── index.css        # 전역 스타일 및 디자인 시스템 (색상 테마)
│   └── main.jsx         # 리액트 엔트리 포인트
├── index.html           # 기본 HTML 템플릿
├── package.json         # 프로젝트 설정 및 라이브러리 관리
├── vite.config.js       # Vite 빌드 설정
├── .gitignore           # Git 업로드 제외 설정
└── README.md            # 프로젝트 소개 및 개발 문서
```

## 📝 커스터마이징 팁

- **테마 색상 변경**: `src/index.css`의 `:root`와 `[data-theme='dark']` 섹션에서 색상 변수를 수정하여 나만의 브랜딩을 적용할 수 있습니다.
- **질문 수정**: `src/App.jsx` 상단의 `questions` 배열을 수정하여 다른 진단 테스트로 변형이 가능합니다.

## ⚖️ 라이선스

이 프로젝트는 오픈소스로 제공됩니다. 개인적인 학습이나 블로그 공유용으로 자유롭게 활용하세요!
