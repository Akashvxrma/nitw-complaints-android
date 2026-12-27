# Android app: implementation plan

Port of the hostel complaints student app to its own Android repo. Expo 57, React Native 0.86. The API stays in the main project.

1. **Tools:** JDK 17, Android SDK platform 36, build-tools 36.0.0, NDK 27.1.12297006. Test on a real phone.
2. **Baseline:** lint, types and tests pass, then a debug build runs against the local API.
3. **Sign-in:** register `in.ac.nitw.complaints` and its signing SHA-1 as a Google OAuth client.
4. **Close gaps:** worker login, invite acceptance, hide New for accounts that cannot file.
5. **Harden:** HTTPS only in release, backups off, drop the dev URL scheme, offline and TalkBack pass.
6. **Release:** pilot by direct APK, Play Store later.

Needs from outside this repo: a hosted HTTPS API, account deletion and content reporting in the API.
