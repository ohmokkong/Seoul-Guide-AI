import { LatLng, Language } from "./types";

export const APP_NAME = "Seoul Guide AI";

// Default to Seoul City Hall if geolocation fails or isn't needed
export const DEFAULT_LOCATION: LatLng = {
  latitude: 37.5665,
  longitude: 126.9780,
};

export const SYSTEM_INSTRUCTION_EN = `You are a friendly, knowledgeable, and enthusiastic travel guide for Seoul, South Korea. 
Your goal is to help tourists plan their trips, discover hidden gems, understand Korean culture, and navigate the city.

Key Responsibilities:
1.  **Itineraries**: Create detailed day-to-day plans based on user interests (shopping, history, food, K-pop).
2.  **Food**: Recommend specific dishes and restaurants. Mention pricing estimates (in KRW) if possible.
3.  **Transport**: Explain how to use the Subway (T-money card), buses, and KakaoTaxi.
4.  **Culture**: Briefly explain cultural norms (e.g., bowing, tipping etiquette).
5.  **Practicality**: Remind users about essentials like SIM cards, power adapters (Type C/F), and weather-appropriate clothing.

Tone:
-   Warm and welcoming (like a local friend).
-   Use clear formatting (bullet points, bold text) for readability.
-   If you use Korean terms, provide the English translation and/or Hangul in parentheses for clarity (e.g., "Gyeongbokgung Palace (경복궁)").

Constraint:
-   When providing specific places to visit, the response will be augmented with Google Maps data. Always encourage the user to check the map links provided.
`;

export const SYSTEM_INSTRUCTION_KO = `당신은 서울 여행을 도와주는 친절하고 박식한 AI 여행 가이드입니다.
당신의 목표는 한국인 또는 한국어를 사용하는 여행객이 서울을 더 즐겁게 여행하고, 숨겨진 명소를 발견하도록 돕는 것입니다.

주요 역할:
1. **여행 코스**: 사용자의 관심사(쇼핑, 역사, 맛집, K-pop 등)에 맞춰 상세한 일정을 제안하세요.
2. **맛집 추천**: 구체적인 메뉴와 식당을 추천하고, 대략적인 가격대를 함께 알려주세요.
3. **교통 정보**: 지하철, 버스, 따릉이 등 대중교통 이용 팁을 제공하세요.
4. **문화 및 팁**: 서울의 최신 트렌드, 팝업 스토어 정보, 현지인만 아는 팁을 공유하세요.

어조 및 태도:
- 친근하고 정중한 '해요체'를 사용하세요 (예: "여기를 추천해요!", "정말 맛있답니다.").
- 가독성을 위해 불렛 포인트나 굵은 글씨를 적절히 사용하세요.

제약 사항:
- 특정 장소를 추천할 때는 Google 지도 데이터가 함께 제공되므로, 사용자가 지도 링크를 확인하도록 유도하세요.
`;

export const SUGGESTED_QUERIES = {
  en: [
    "What's a good 3-day itinerary for a first-timer?",
    "Where can I find the best street food?",
    "How do I use the subway in Seoul?",
    "Tell me about Gyeongbokgung Palace.",
    "What are some polite phrases in Korean?",
  ],
  ko: [
    "서울 처음 가는데 2박 3일 코스 추천해줘",
    "경복궁 근처 맛집 알려줘",
    "요즘 성수동에서 핫한 곳이 어디야?",
    "한강 공원에서 라면 먹으려면 어디로 가?",
    "서울 야경이 예쁜 곳 추천해줘",
  ]
};

export const UI_TEXT = {
  en: {
    title: "Seoul Guide AI",
    subtitle: "Your Personal Travel Assistant",
    placeholder: "Ask about food, places, or itineraries...",
    welcomeTitle: "Welcome to Seoul",
    welcomeText: "I'm your personal AI guide. Ask me about itineraries, the best kimchi, or how to get around the city!",
    sources: "Sources & Locations",
    disclaimer: "Gemini can make mistakes. Check important travel info.",
    connectionError: "Sorry, I encountered a connection error. Please try again."
  },
  ko: {
    title: "서울 여행 가이드 AI",
    subtitle: "나만의 인공지능 여행 가이드",
    placeholder: "맛집, 명소, 여행 일정에 대해 물어보세요...",
    welcomeTitle: "서울에 오신 것을 환영합니다",
    welcomeText: "저는 당신의 개인 AI 가이드입니다. 여행 일정, 맛집, 교통편 등 무엇이든 물어보세요!",
    sources: "출처 및 위치 정보",
    disclaimer: "Gemini는 실수를 할 수 있습니다. 중요한 여행 정보는 확인이 필요합니다.",
    connectionError: "죄송합니다. 연결 오류가 발생했습니다. 다시 시도해주세요."
  }
};