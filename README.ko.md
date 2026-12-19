# fan.fediverse.ro — ASFAN-루마니아

[English](README.en.md) · [Română](README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · **한국어** · [中文](README.zh.md)

**ASFAN**(미확인 항공우주 현상 연구 협회)의 정적 사이트로, `asfanufo.ro`(Joomla, 기사 약 210건)와 `site.asfan.online`(RO/EN 전체 문서)의 콘텐츠를 통합합니다. 쿠키 없음, 추적 없음, GitHub Pages. 자체 생성기, 의존성 없음, **Node.js 24+**. 모델: `string.fediverse.ro`.

- `content/posts`, `content/pages` — 콘텐츠(RO). `content/i18n/en/` — site.asfan.online에서 가져온 EN 번역. 알려진 날짜가 없는 자료에는 `dated: false`가 지정됩니다(날짜가 표시되지 않음).
- 테마: **ASFAN**(기본, site.asfan.online과 동일), **ASFANUFO**(클래식, asfanufo.ro와 동일), 애니메이션/고대비 테마.
- `content/media-map.json` — 이미지는 asfanufo.ro의 원본에 연결된 상태로 유지됩니다. `npm run images`가 이미지를 `content/media`에 내려받습니다(자신의 컴퓨터에서 실행한 다음 커밋하십시오).

```bash
npm run build:single   # index.html (단일 파일)
npm run build          # dist/에 전체 사이트
npm run admin          # 로컬 관리
```
게시: `main`에 push → GitHub Actions. `CNAME`: `fan.fediverse.ro`. 커밋은 `alexio@trom.tf`로 합니다. 라이선스: Apache-2.0.

## 언어(30)

사이트는 string.fediverse.ro와 같은 30개 언어로 제공됩니다: ro, en, fr, it, es, pt, de, hu, uk, ru, bg, sr(키릴 문자), mk, pl, cs, sk, hr, sq, el, hy, tr, crh(크림 타타르어, 라틴 문자), rmy(블라크 로마니어), rue(루신어), yi(이디시어, 오른쪽에서 왼쪽), eo, la, ja(일본어), ko(한국어), zh(간체 중국어). 각 언어에는 고유한 주소(`/<cod>/`, 루마니아어는 루트에 그대로 있음), `hreflang`, 사이트맵이 있습니다. 언어 선택기는 헤더(휴대폰에서는 검색이 있는 하단 시트), 푸터, 사이드바에 있습니다. 첫 방문 시에는 휴대폰 언어로 부담 없는 제안이 표시되며 자동 리디렉션은 없고, 언어 링크는 현재 페이지를 유지합니다.

- `single/i18n/langs.json` — 언어 레지스트리(코드, 고유 이름, BCP 47, `og:locale`, `dir`, 날짜를 숫자로 쓰는지 여부).
- `single/i18n/<cod>.json` — 인터페이스(약 500개 텍스트, 키는 루마니아어 텍스트), 제목, 설명, 레이블, 푸터. 검증: `node single/i18n/check.mjs`(누락되거나 불필요한 키, `{0}` 치환, 서로 다른 문자 체계가 섞인 글자).
- `content/i18n/<cod>/pages/*.md` 및 `content/i18n/<cod>/posts/*.md` — 번역된 페이지와 기사(파일 이름은 RO와 동일). 자체 번역이 없으면 텍스트가 영어(그다음 루마니아어)로 표시되며 안내와 루마니아어 원문 링크가 붙습니다. 안내 페이지, 사이트맵, RSS에는 실제로 번역된 것만 포함됩니다.
- 추가된 27개 언어에서 번역된 것(번역되지 않은 것은 안내와 함께 영어로 표시됨): 전체 인터페이스(약 500개 텍스트)와 27개 페이지 전부. 주요 페이지 9개(소개, 임원진, 목격 신고하기, 웹 링크, 문의, DDF, 품질, 홈, 강좌), 섹션 페이지 10개(해외 소식, 최근 신고, UFO 교육, ASFAN 조사, 견해와 가설, E.T. 접촉, 행사, 역사, RUFOR 잡지, 영화), 애플리케이션 및 카탈로그 페이지 8개(orarium, terra, nomia, valea-plopului-1972, catalog-extern, open-zoo, galerie-foto, cazuri-din-lume). w26 페이지와 기사는 영어로 남습니다. 기사 590건은 루마니아어, 영어, 프랑스어로만 존재합니다(다른 언어에서는 영어 버전이 열리고 그다음 루마니아어 버전이 안내와 함께 열림).
- 새 언어를 추가하려면 `langs.json`에 항목을, `<cod>.json`에 사전을, (선택 사항으로) 페이지를 추가하십시오. 사전이 있는 언어는 빌드 때 자동으로 활성화됩니다.
- 나중에 추가된 언어의 번역은 AI의 도움으로 만들어졌으며 원어민의 검토를 받지 않았습니다(안내는 언어 시트에 표시됨). 가장 불확실한 언어는 rmy, rue, crh, yi, hy, sq, eo, la이고, ja, ko, zh는 가장 최근에 추가되어 아직 원어민의 검토를 받지 않았습니다. 수정은 위의 파일에서 직접 합니다.
- 일본어, 한국어, 중국어: `single/search.js`는 이 언어들에서 부분 문자열로 검색하며(단어 사이에 공백이 없음) 한 글자만으로도 검색됩니다. 강조(`*…*`)는 기울임꼴이 아니라 곧게 선 굵은 글씨로 표시됩니다(클래스 `cj`, `lib.mjs`와 `single/extra.css` 참조). 외부 링크와 동영상의 숨겨진 텍스트는 `single/i18n/md.json`에 있습니다.

## 품질 및 보안

- 페이지에는 `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`이 지정된 `Content-Security-Policy`가 있습니다. 인라인 스크립트는 SHA-256 해시로만 허용됩니다(스타일은 아직 `'unsafe-inline'`을 사용함).
- 쿠키를 설정하지 않으며, `localStorage`에는 화면과 진동 설정만 브라우저에 로컬로 저장합니다. 분석 도구와 서드파티 스크립트가 없습니다.
- 허용되는 외부 임베드는 다음뿐입니다(`frame-src`): `youtube-nocookie` 모드의 YouTube, `videos.trom.tf`, OpenStreetMap 지도.
- 취약점 신고: [SECURITY.ko.md](SECURITY.ko.md). 의존성 업데이트는 Dependabot이 추적합니다.
