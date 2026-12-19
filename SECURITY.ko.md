# 보안 정책

[English](SECURITY.en.md) · [Română](SECURITY.md) · [Français](SECURITY.fr.md) · [Italiano](SECURITY.it.md) · [Español](SECURITY.es.md) · [Português](SECURITY.pt.md) · [Deutsch](SECURITY.de.md) · [Magyar](SECURITY.hu.md) · [Українська](SECURITY.uk.md) · [Romani čhib](SECURITY.rmy.md) · [Türkçe](SECURITY.tr.md) · [Qırımtatarca](SECURITY.crh.md) · [Русский](SECURITY.ru.md) · [Српски](SECURITY.sr.md) · [Slovenčina](SECURITY.sk.md) · [Български](SECURITY.bg.md) · [Hrvatski](SECURITY.hr.md) · [Ελληνικά](SECURITY.el.md) · [ייִדיש](SECURITY.yi.md) · [Čeština](SECURITY.cs.md) · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · [Русиньскый язык](SECURITY.rue.md) · [Shqip](SECURITY.sq.md) · [Македонски](SECURITY.mk.md) · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · [日本語](SECURITY.ja.md) · **한국어** · [中文](SECURITY.zh.md)

정적 사이트(GitHub Pages)이며 쿠키, 추적, 서드파티 스크립트가 없습니다.

**취약점 신고:** alexio@trom.tf로 연락하거나 저장소에서 비공개 *Security advisory*를 여십시오. `/.well-known/security.txt`도 참조하십시오.

적용된 조치: 스크립트에 대한 SHA-256 해시 기반 CSP(`scripts/verify-security.mjs`가 회귀 발생 시 배포를 중단합니다), `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`, referrer 정책, 인라인 핸들러 없음, `rel=noopener`가 붙은 외부 링크, 배포 워크플로의 최소 권한, Dependabot 자동 업데이트.
