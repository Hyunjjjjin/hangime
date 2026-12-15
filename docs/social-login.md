# 카카오·구글 로그인 켜기 (한 번만 하면 돼요)

앱 쪽 버튼은 이미 만들어 두었어요. 아래 설정을 해야 버튼이 동작해요.
필요한 주소 두 개를 먼저 복사해 두세요.

- **콜백 주소**: `https://uryndvuduoafpuslzusr.supabase.co/auth/v1/callback`
- **앱 주소**: `https://hyunjjjjin.github.io/hangime/`

---

## 0. Supabase: 앱 주소 등록 (처음 한 번)

1. Supabase → **Authentication** → **URL Configuration**
2. **Redirect URLs** → **Add URL** → 앱 주소 붙여넣기 → **Save**

---

## 1. 카카오

### 1-1. 카카오 개발자 사이트
1. https://developers.kakao.com 에 카카오 계정으로 로그인
2. **내 애플리케이션** → **애플리케이션 추가하기** → 앱 이름 `한김에`, 회사 이름은 본인 이름 → 저장
3. 만든 앱 → **앱 설정 → 앱 → 플랫폼 키**에서 **REST API 키**를 누르기
   - **REST API 키** 복사해 두기 (= Client ID)
   - **카카오 로그인 리다이렉트 URI**에 콜백 주소 붙여넣기
   - **클라이언트 시크릿** 코드 복사해 두기 (= Client Secret), **활성화** 켜기 → 저장
4. **제품 설정 → 카카오 로그인 → 일반**: **사용 설정** 상태를 **ON**
5. **제품 설정 → 카카오 로그인 → 동의항목**: **닉네임**, **프로필 사진**을 **필수 동의**(또는 선택 동의)로 설정
   - **카카오계정(이메일)**은 비즈 앱이 아니면 켤 수 없을 수 있어요. 그럴 땐 그냥 두세요.

### 1-2. Supabase
1. Supabase → **Authentication** → **Sign In / Providers** → **Kakao**
2. **Enable** 켜기, **REST API Key**(Client ID)와 **Client Secret Code** 붙여넣기
3. **Allow users without an email**이 보이면 켜기 (이메일 동의를 못 받은 경우)
4. **Save**

---

## 2. 구글

### 2-1. 구글 클라우드 콘솔
1. https://console.cloud.google.com 에 구글 계정으로 로그인 → 위쪽에서 **새 프로젝트** 만들기 (이름 `hangime`)
2. 왼쪽 메뉴 **API 및 서비스** → **OAuth 동의 화면**(또는 **Google 인증 플랫폼**) → **시작하기**
   - 앱 이름 `한김에`, 지원 이메일 = 내 이메일, 대상 **외부** → 만들기
3. **클라이언트** → **클라이언트 만들기**
   - 애플리케이션 유형 **웹 애플리케이션**
   - **승인된 자바스크립트 원본**: `https://hyunjjjjin.github.io`
   - **승인된 리디렉션 URI**: 콜백 주소
   - 만들기 → **클라이언트 ID**와 **클라이언트 보안 비밀번호** 복사해 두기
4. **대상**(Audience)에서 **앱 게시**(프로덕션으로 푸시)를 누르면 누구나 로그인할 수 있어요. 안 누르면 **테스트 사용자**로 추가한 사람만 돼요.

### 2-2. Supabase
1. Supabase → **Authentication** → **Sign In / Providers** → **Google**
2. **Enable** 켜기, **Client ID**와 **Client Secret** 붙여넣기 → **Save**

---

## 시험하기
앱 → **내 정보** → **카카오로 시작하기** / **구글로 시작하기**
막히면 오류 화면을 캡처해 주세요. (카카오 `KOE` 로 시작하는 번호가 나오면 그 번호가 원인을 알려 줘요.)

⚠️ 클라이언트 시크릿, 보안 비밀번호는 Supabase 화면에만 넣고, 깃허브나 채팅에는 올리지 마세요.
