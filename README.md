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

## Q5 Decide for the Cafe

| Data | Database | Reason (row of the table) |
|---|---|---|
| a) Menu and prices | Supabase | Type of data: every item has the same columns (name, price, details), so it is structured. |
| b) Favourite items | AsyncStorage | Ideal use case: it is a small list that stays on one phone. |
| c) Cart before ordering | SQLite | Type of data: each cart row has an item, a price and a quantity, so it is structured. |
| d) Confirmed orders | Firestore | Ideal use case: the student's phone and the staff's phone must share live data. |
| e) Login session | AsyncStorage | Ideal use case: it is one small value saved on the phone. |

### The internet is down for one hour

**Still work:** favourites, cart and login session, because they are saved on the phone.

**Stop:** the menu, because Supabase has no built-in offline support, and confirmed orders, because they cannot reach the staff.

### The choice I change

I move the menu from Supabase to Firestore. Firestore keeps a saved copy on the phone, so a student who opened the menu before can still see it. The price may be a little old until the internet is back.

Now only confirmed orders stop. An order is kept on the phone and sent when the internet is back, but the staff cannot see it during that hour.
