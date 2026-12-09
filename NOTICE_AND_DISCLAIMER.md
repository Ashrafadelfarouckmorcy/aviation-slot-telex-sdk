# Legal Notice, Operational Safety Disclaimer & Data Independence Declaration

## 1. Operational Aviation Safety Disclaimer (No Dispatch Certification)
This software (`aviation-slot-telex-sdk`) is an open-source text-parsing and mathematical validation utility intended strictly for **software development, interoperability testing, academic research, and non-critical schedule prototyping**.

- It is **NOT** certified operational flight-dispatch, air-traffic-management (ATM), or aerodrome safety-critical software.
- Airport slot coordinators, airline schedule planners, and ground operations personnel must verify all slot clearances, Declared Distances, Minimum Connect/Turnaround Times (MCT), and pavement ratings (`ACN/PCN` or `ACR/PCR`) against official published Aeronautical Information Publications (`AIP`) and authoritative coordination systems.
- Under the **MIT License**, the authors assume **zero liability** for any operational, commercial, or scheduling decisions made using outputs from this library.

## 2. Clean-Room Implementation & Standards / Trademark Independence
- This library is a **100% original, clean-room software implementation** written from scratch to parse and serialize plain-text schedule coordination telex formats commonly exchanged in civil aviation (`SCR`, `SMA`, `SIR`, `SAQ`, `SHL`, `SAL`, `WCR`, `WMA`, `WSH`, `WIR`, `GCR`).
- **No copyrighted manual text, proprietary database tables, or restricted documents** from any standards body are reproduced or distributed in this repository.
- This project is **independent** and is **NOT affiliated with, sponsored by, or endorsed by** the International Air Transport Association (**IATA**), the International Civil Aviation Organization (**ICAO**), **EUROCONTROL**, or any national civil aviation authority or airport operator. Any references to message designators or annex calculation tolerances are purely descriptive for technical interoperability.

## 3. Employer Independence & Zero Confidential Data Declaration
- This repository is developed and published as an **independent, general-purpose software engineering library**.
- It contains **ZERO proprietary source code, ZERO internal airport configurations, ZERO real-world operational flight schedules, ZERO confidential airline telexes, and ZERO API keys or credentials** belonging to any airport operator, airline, or employer.
- Every example, CLI fixture, and automated unit test in this repository uses **100% synthetic fictional identifiers** (such as station `AAA`, flights `XX101/XX102`, `ZZ901`, and fictional tail `N900ZZ`).

---

## إخلاء المسؤولية القانونية والتشغيلية وإقرار استقلالية البيانات (النسخة العربية)

1. **إخلاء المسؤولية التشغيلية والملاحية:** هذه المكتبة البرمجية مخصصة حصرياً لأغراض تطوير البرمجيات، البحث العلمي، والتجارب التقنية لمعالجة النصوص؛ وهي **ليست نظاماً معتمداً لإصدار تصاريح التشغيل الفعلي أو الملاحة الجوية**. يتحمل المستخدم وحده مسؤولية المراجعة البشرية والتنظيمية لأي بيانات وفق أدلة الطيران الرسمية (`AIP`).
2. **استقلالية التنفيذ البرمجي والعلامات التجارية:** كود هذه المكتبة مكتوب بالكامل من الصفر (`Clean-Room Implementation`) للتعامل مع الصيغ النصية المتداولة لبرقيات التنسيق، ولا يتضمن أي نصوص أو جداول منسوخة من أي مطبوعات محمية بحقوق نشر، والمشروع **غير تابع رسمياً ولا معتمد من** منظمة `IATA` أو `ICAO` أو أي سلطة طيران مدني أو شركة مطارات.
3. **خلو المستودع التام من أي بيانات عمل أو معلومات سرية:** يخلو هذا المستودع بنسبة **100%** من أي بيانات تشغيلية حقيقية، أو إعدادات مطارات داخلية، أو برقيات شركات طيران فعلية، أو مفاتيح ربط؛ وجميع الأمثلة والاختبارات المرفقة افتراضية بالكامل (`AAA`, `XX101`, `N900ZZ`).
