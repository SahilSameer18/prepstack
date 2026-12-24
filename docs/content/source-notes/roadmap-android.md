# Roadmap source notes: Android Development (11 Nov 2026)

Facts are restated in our own words. All pages below loaded (HTTP 200) on 11 Nov 2026 and `npm run check:links` showed no broken link for this roadmap. Where a fetch tool gave only a summary of a long page, the claim is marked in `SOURCES.md` as "summary". Time ranges, goals and checkpoints are our estimates and opinions, not facts from the pages.
Status: read by us; two AI reviewers (not an outside reader) read the steps against this file. Written for a non-technical reader (owner rule, 11 Nov 2026).

## Steps (topics follow the headings and sections of the pages listed under each step)

### kotlin-basics: Kotlin Basics
- Pages used: Welcome to our tour of Kotlin – Kotlin docs <https://kotlinlang.org/docs/kotlin-tour-welcome.html>; Coroutines guide – Kotlin docs <https://kotlinlang.org/docs/coroutines-guide.html>
- In-app practice: oops:oops-basics
- Time 30 to 50 hours: our estimate
- Project: Kotlin

### android-fundamentals: Android Fundamentals
- Pages used: Android Basics with Compose – Android Developers <https://developer.android.com/courses/android-basics-compose/course>; Activity lifecycle – Android Developers <https://developer.android.com/guide/components/activities/activity-lifecycle>; Build your first app – Android Developers <https://developer.android.com/guide>
- Time 50 to 80 hours: our estimate
- Project: Android (Kotlin)

### modern-ui-with-compose: Modern UI with Compose
- Pages used: Jetpack Compose documentation – Android Developers <https://developer.android.com/develop/ui/compose/documentation>; State and Jetpack Compose – Android Developers <https://developer.android.com/develop/ui/compose/state>; Navigation with Compose – Android Developers <https://developer.android.com/develop/ui/compose/navigation>
- Time 30 to 45 hours: our estimate
- Project: Android (Kotlin)

### data-storage: Data Storage
- Pages used: Save data in a local database using Room – Android Developers <https://developer.android.com/training/data-storage/room>; DataStore – Android Developers <https://developer.android.com/topic/libraries/architecture/datastore>; Data and file storage overview – Android Developers <https://developer.android.com/training/data-storage>
- In-app practice: dbms:dbms-sql, dbms:dbms-keys-constraints
- Time 15 to 25 hours: our estimate
- Project: Android (Kotlin)

### networking-api-calls: Networking & API Calls
- Pages used: Connect to the network – Android Developers <https://developer.android.com/training/basics/network-ops/connecting>; Android Basics with Compose – Android Developers <https://developer.android.com/courses/android-basics-compose/course>
- In-app practice: cn:cn-http-https-tls
- Time 15 to 25 hours: our estimate
- Project: Android (Kotlin)

### firebase-services: Firebase Services
- Pages used: Add Firebase to your Android project – Firebase docs <https://firebase.google.com/docs/android/setup>; Firebase Authentication – Firebase docs <https://firebase.google.com/docs/auth>; Cloud Firestore – Firebase docs <https://firebase.google.com/docs/firestore>
- Time 20 to 30 hours: our estimate
- Project: Android (Kotlin)

### testing-debugging: Testing & Debugging
- Pages used: Test apps on Android – Android Developers <https://developer.android.com/training/testing>; Logcat – Android Studio docs <https://developer.android.com/studio/debug/logcat>; Get started with Firebase Crashlytics – Firebase docs <https://firebase.google.com/docs/crashlytics/get-started?platform=android>
- Time 15 to 25 hours: our estimate
- Project: Android (Kotlin)

### publishing: Publishing
- Pages used: Distribute your apps on Google Play – Android Developers <https://developer.android.com/distribute>; Sign your app – Android Studio docs <https://developer.android.com/studio/publish/app-signing>; App testing requirements for new personal accounts – Play Console Help <https://support.google.com/googleplay/android-developer/answer/14151465?hl=en&ref_topic=7072031>
- Time 10 to 20 hours: our estimate
- Project: Android (Kotlin)

## Not read, unverified, or removed
- Retrofit and OkHttp docs sites returned 404; their GitHub pages (a mirror name was shown) were read for what they are, so they are named in the step but not linked. Kotlin docs home page is JS-rendered (only the title came through).
- Push notifications (Firebase Cloud Messaging) are no longer a topic: the page was not read. Monetization and ratings are no longer topics: only the Distribute page title/topics were read.
- Play Console testing rule (closed test with at least 12 testers for 14 days for personal accounts created after 13 Nov 2023) is from the Play Console Help article; Google changes this, so the step tells learners to check the article. Android Basics course time is the page's unit hours (about 100 hours in total, our sum); we do not repeat it as the step time.
- Android pages show no licence line; restated only. Several pages showed no title in the fetch.

## Terms of use
MDN: Creative Commons. Wikipedia: CC BY-SA 4.0. OWASP: CC BY-SA 4.0. Python docs: PSF licence. scikit-learn: BSD. FastAPI: MIT. Other sites: copyright notices with no open licence; we restate and link, we do not copy.

## Phase 8.1 research — 24 December 2026 (UTC)

This dated addendum supersedes broad topic-summary presentation decisions, not the historical execution/review records above. It records curriculum design research, not a new lesson release, independent review or measured learner outcome.

### Primary sources read for this batch

- **P08 — [Android Basics with Compose](https://developer.android.com/courses/android-basics-compose/course)**: Course units and prerequisite descriptions, state/testing/storage/network progression; no emulator run.
- **P09 — [Android architecture recommendations](https://developer.android.com/topic/architecture/recommendations)**: Layered architecture, UI/data separation and recommendation levels; adapt to app needs.
- **P10 — [Kotlin coroutines basics](https://kotlinlang.org/docs/coroutines-basics.html)**: Suspension, concurrency and coroutine scope examples; no execution.

### Resulting curriculum decisions

- Separate Kotlin language, coroutine basics and Android lifecycle before complex UI/data work.
- Make state hoisting, recomposition, ViewModel/repository boundaries, offline errors and lifecycle-aware cancellation visible.
- Firebase is optional; local persistence/networking and a local APK route remain useful without managed services or store fees.

The [Android Development draft](../roadmap-curriculum.json) uses design key `android` and retains every current milestone ID. Named group topics, explicit prerequisites, entry bridges, optional depth and experienced follow-ups are in that single structured overlay. Sources support the stated scope, not every linked site in full; exact group-level resource assignments, original exercises and rubric execution are Phase 8.3 work. Existing estimates are preserved, not newly calibrated.

Learner/practical evidence and research limits are separated in the [Phase 8.1 synthesis](roadmap-phase81.md#learner-and-interview-evidence). Public reports guide emphasis; no survey/interview-frequency or employer-readiness claim is inferred. Existing teacher review of Notes does not review this new roadmap draft.
