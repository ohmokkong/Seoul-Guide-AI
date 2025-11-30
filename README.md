<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1X16GC1-S0YclPNMmTIsHj09VwaM9HXGr

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev
`

# 서울 가이드 AI 프로젝트

## 프로젝트 개요

이 프로젝트는 Gemini API와 상호작용하도록 설계된 Vite 및 TypeScript로 구축된 React 기반 웹 애플리케이션입니다. 서울과 관련된 가이드 또는 대화형 경험을 제공하여 생성형 AI 기능을 활용하는 AI 스튜디오 앱 역할을 합니다.

**주요 기술:**

- **프론트엔드:** React, TypeScript, Vite
- **AI 통합:** Google Gemini API (`@google/genai`)
- **패키지 관리:** npm

## 빌드 및 실행

### 전제 조건

- Node.js (LTS 권장)

### 로컬 개발

1. **종속성 설치:**

   ```bash
   npm install
   ```

2. **Gemini API 키 구성:**
   프로젝트 루트에 `.env.local` 파일을 생성하고 Gemini API 키를 설정합니다.

   ```
   GEMINI_API_KEY=YOUR_GEMINI_API_KEY
   ```

   `YOUR_GEMINI_API_KEY`를 실제 API 키로 대체하십시오.

3. **개발 서버 실행:**

   ```bash
   npm run dev
   ```

   이는 일반적으로 `http://localhost:5173`에서 접근 가능한 개발 서버를 시작합니다.

### 프로덕션용 빌드

애플리케이션의 프로덕션 준비 빌드를 생성하려면:

```bash
npm run build
```

빌드 아티팩트는 `dist` 디렉토리에 배치됩니다.

### 프로덕션 빌드 미리보기

로컬에서 프로덕션 빌드를 미리 보려면:

```bash
npm run preview
```

## 개발 규칙

- **언어:** TypeScript
- **프레임워크:** React
- **빌드 도구:** Vite
- **컴포넌트 구조:** 컴포넌트는 `components/` 디렉토리에 있습니다.
- **서비스:** API 상호작용 로직은 `services/` 디렉토리, 특히 Gemini API 호출을 위한 `services/gemini.ts`에 구성되어 있습니다.
- **구성:** 프로젝트 구성은 `vite.config.ts` 및 `tsconfig.json`을 통해 처리됩니다.
- **환경 변수:** API 키와 같은 민감한 정보는 `.env.local`을 사용하여 관리됩니다.
