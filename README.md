# Campus Cafe

CSI-513 Mobile Application Development, Assignment 1.

Run it: `npm install`, then `npx expo start`.

## Q4 Know Your Databases

| | AsyncStorage (phone) | SQLite (phone) | Supabase (cloud) | Firebase Firestore (cloud) |
|---|---|---|---|---|
| **Documentation** | [docs.expo.dev/versions/latest/sdk/async-storage](https://docs.expo.dev/versions/latest/sdk/async-storage/) | [docs.expo.dev/versions/latest/sdk/sqlite](https://docs.expo.dev/versions/latest/sdk/sqlite/) | [supabase.com/docs/guides/database/overview](https://supabase.com/docs/guides/database/overview) | [firebase.google.com/docs/firestore](https://firebase.google.com/docs/firestore) |
| **Storage structure** | Object-based NoSQL, key-value pairs | Tabular SQL, tables and rows | Tabular SQL, Postgres tables | Object-based NoSQL, documents in collections |
| **Type of data** | Flexible, small text values | Structured rows and columns | Structured, related tables | Flexible, nested documents |
| **Offline support** | Yes, always on the phone | Yes, always on the phone | No built-in offline support | Yes, saved copy syncs later |
| **Ideal use case** | Small settings on one phone | Many records on one phone | Shared data in linked tables | Live data shared between phones |
| **Scalability** | Low, one phone, small data | Medium, one phone, more data | High, upgrade the server size | Very high, grows by itself |
