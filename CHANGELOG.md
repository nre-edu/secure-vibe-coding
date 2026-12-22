# Changelog · سجل التغييرات

[English guide](README.md) · [الدليل العربي](README.ar.md)

## Unreleased · تغييرات على main

Policy **1.1** · **36** checks · [Compare with v1.1.0](https://github.com/nre-edu/secure-vibe-coding/compare/v1.1.0...main)

- Added bilingual update instructions and an opt-in project-start notice. The checker compares the installed skill with GitHub without installing anything. Existing installations need a manual update to receive it.
- [Checks 01 and 27](https://github.com/nre-edu/secure-vibe-coding/commit/4a56668b0a599fae35031a9b6aa4d6bd55aa7036) now cover independent account and IP limits for login, OTP and recovery, temporary backoff, generic errors and denial tests. The starting limit is five attempts in 15 minutes, adjustable by project.
- [Compatibility documentation](https://github.com/nre-edu/secure-vibe-coding/commit/307e80db9791a55c2fae79605c91856abc063b1c) distinguishes installation, explicit invocation and automatic selection.

### بالعربية

- أضفنا تعليمات التحديث باللغتين وتنبيهًا اختياريًا عند بدء مشروع. يقارن التنبيه الملفات دون تثبيت أي تحديث. تحتاج النسخ السابقة إلى تحديث يدوي أول مرة.
- حدّثنا البندين 01 و27 ليشملا حدودًا مستقلة للحساب وعنوان IP عند الدخول والتحقق بالرموز واستعادة الحساب، مع تأخير مؤقت ورسائل عامة واختبارات رفض. الحد المبدئي خمس محاولات خلال 15 دقيقة، ويُضبط حسب المشروع.
- وضّحنا نتائج التوافق والفرق بين التثبيت والاستدعاء الصريح والاختيار التلقائي.

## [v1.1.0](https://github.com/nre-edu/secure-vibe-coding/releases/tag/v1.1.0)

First public release with Arabic and English policies, 36 checks, five workflows, a visual identity and MIT licensing for original contributions.

أول إصدار عام بالقواعد العربية والإنجليزية، و36 فحصًا وخمسة أوضاع عمل وهوية بصرية ورخصة MIT للمساهمات الأصلية.
