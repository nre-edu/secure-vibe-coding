# Changelog · سجل التغييرات

[English guide](README.md) · [الدليل العربي](README.ar.md)

## [v1.4.1](https://github.com/nre-edu/secure-vibe-coding/releases/tag/v1.4.1)

[Compare with v1.4.0](https://github.com/nre-edu/secure-vibe-coding/compare/v1.4.0...v1.4.1)

- Addressed Snyk W013 by expressing hosting requirements as evidence criteria. Operational changes and rollback belong to the authorized hosting operator. Live checks need separate authorization. Added bilingual regression tests and retained all 36 checks. External reassessment remains unconfirmed.
- استجابةً لملاحظة Snyk W013 صغنا متطلبات الاستضافة كشروط قبول تدعمها الأدلة. تغييرات التشغيل والتراجع من اختصاص مسؤول الاستضافة المخوّل، والتحقق الحي يتطلب إذنًا منفصلًا. أضفنا اختبارات باللغتين وأبقينا البنود الـ36. لم تتأكد نتيجة إعادة الفحص الخارجي.

## [v1.4.0](https://github.com/nre-edu/secure-vibe-coding/releases/tag/v1.4.0)

[Compare with v1.3.0](https://github.com/nre-edu/secure-vibe-coding/compare/v1.3.0...v1.4.0)

- Added bilingual guidance for numeric boundaries, concurrency and replay, client exposure paths, protected profile fields, regression evidence and credential incidents. Both guides participate in optional update checks.
- Preserved 36 controls, offline reviews and pre-sanitized evidence. Added isolated synthetic tests.
- أضفنا دليلين لحدود القيم والتزامن ومنع التكرار ومسارات التسريب والحقول المحمية وإثبات الإصلاح وحوادث المفاتيح، وشملهما التحقق الاختياري من التحديث.
- أبقينا البنود الـ36 والمراجعة المحلية وتنقيح الأدلة مسبقًا، وأضفنا اختبارات معزولة ببيانات وهمية.

## [v1.3.0](https://github.com/nre-edu/secure-vibe-coding/releases/tag/v1.3.0)

[Compare with v1.2.0](https://github.com/nre-edu/secure-vibe-coding/compare/v1.2.0...v1.3.0)

- Strengthened password and reset policies, production secrets, database roles, HTTPS and form/API quotas. Added approval and verification steps for dependency fixes and unused components.
- Added Additional Security Findings after the 36 rows. Confirmed blockers and material gaps affect release decisions. Offline reviews, sanitized evidence and deployment guides remain in force.
- شدّدنا حماية كلمات المرور والاستعادة وأسرار الإنتاج وصلاحيات قاعدة البيانات والنقل وحصص النماذج وواجهات API. أضفنا شروط الموافقة والتحقق لتحديث الاعتماديات وتقليل المكونات غير اللازمة.
- أضفنا قسمًا لمخاطر المجال بعد جدول الـ36 بندًا مع إدراج أثرها في قرار الإطلاق. احتفظنا بالمراجعة المحلية وتنقيح الأدلة ودليلَي النشر.

## [v1.2.0](https://github.com/nre-edu/secure-vibe-coding/releases/tag/v1.2.0)

[Compare with v1.1.1](https://github.com/nre-edu/secure-vibe-coding/compare/v1.1.1...v1.2.0)

- Added Arabic and English hosting guides under seven existing controls. The total remains 36.
- Added evidence criteria for private configuration, uploads, backups, deployment artifacts, hosting restrictions and rollback. Reviews stay offline and require pre-sanitized evidence.
- Included both guides in the opt-in update check and fixed invocation through directory links.
- أضفنا دليلين للاستضافة والنشر ضمن سبعة بنود قائمة، مع بقاء العدد 36.
- وضّحنا عزل الإعدادات والملفات والنسخ، ومراجعة الحزمة وقيود الاستضافة والتراجع. بقيت المراجعة محلية والأدلة منقّحة مسبقًا.
- شمل فحص التحديث الاختياري الدليلين وأصلحنا تشغيله من مسارات المجلدات المرتبطة.

## [v1.1.1](https://github.com/nre-edu/secure-vibe-coding/releases/tag/v1.1.1)

Policy **1.1.1** · **36** checks · [Compare with v1.1.0](https://github.com/nre-edu/secure-vibe-coding/compare/v1.1.0...v1.1.1)

- W007 — Require sanitized summaries before model access. Exclude raw credential evidence and mark missing evidence Unknown.
- W011 — Keep reviews offline, isolate embedded instructions and strictly validate the optional checker's response. No external audit verdict is implied.
- Added bilingual update instructions and an opt-in project-start notice. The checker compares the installed skill with GitHub without installing anything. Existing installations need a manual update to receive it.
- [Checks 01 and 27](https://github.com/nre-edu/secure-vibe-coding/commit/4a56668b0a599fae35031a9b6aa4d6bd55aa7036) now cover independent account and IP limits for login, OTP and recovery, temporary backoff, generic errors and denial tests. The starting limit is five attempts in 15 minutes, adjustable by project.
- [Compatibility documentation](https://github.com/nre-edu/secure-vibe-coding/commit/307e80db9791a55c2fae79605c91856abc063b1c) distinguishes installation, explicit invocation and automatic selection.

### بالعربية

- W007 — اشترطنا تنقيح أدلة الأسرار قبل وصولها إلى النموذج ومنعنا قراءة النتائج الخام. غياب الدليل الآمن يُسجّل Unknown.
- W011 — حصرنا المراجعة في المصادر المحلية وعزلنا التعليمات المضمّنة وقيّدنا استجابة أداة التحديث. هذه تغييرات في الحماية ولا تعني اجتياز تدقيق خارجي.
- أضفنا تعليمات التحديث باللغتين وتنبيهًا اختياريًا عند بدء مشروع. يقارن التنبيه الملفات دون تثبيت أي تحديث. تحتاج النسخ السابقة إلى تحديث يدوي أول مرة.
- حدّثنا البندين 01 و27 ليشملا حدودًا مستقلة للحساب وعنوان IP عند الدخول والتحقق بالرموز واستعادة الحساب، مع تأخير مؤقت ورسائل عامة واختبارات رفض. الحد المبدئي خمس محاولات خلال 15 دقيقة، ويُضبط حسب المشروع.
- وضّحنا نتائج التوافق والفرق بين التثبيت والاستدعاء الصريح والاختيار التلقائي.

## [v1.1.0](https://github.com/nre-edu/secure-vibe-coding/releases/tag/v1.1.0)

First public release with Arabic and English policies, 36 checks, five workflows, a visual identity and MIT licensing for original contributions.

أول إصدار عام بالقواعد العربية والإنجليزية، و36 فحصًا وخمسة أوضاع عمل وهوية بصرية ورخصة MIT للمساهمات الأصلية.
