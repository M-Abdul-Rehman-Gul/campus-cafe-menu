# Part B — Where Should the Cafe Keep Its Data?

CSI-513 Mobile Application Development — Assignment 1. Written analysis only.
No database is built into the app; the menu data lives in the code.

## Q4 — Know Your Databases

|  | AsyncStorage | SQLite | Supabase | Firebase Firestore |
| --- | --- | --- | --- | --- |
| Docs | https://github.com/react-native-async-storage/async-storage | https://docs.expo.dev/versions/latest/sdk/sqlite/ | https://supabase.com/docs | https://firebase.google.com/docs/firestore |
| Storage structure | Key-value string pairs | Tabular SQL tables | Tabular SQL Postgres tables | Object-based NoSQL documents |
| Type of data it handles best | Small simple key-value data | Structured data, one device | Structured data, many users | Flexible document data |
| Offline support | Works fully offline | Works fully offline | Needs internet connection | Works offline, syncs later |
| Ideal use case | Small settings and tokens | Structured data on device | Shared backend with auth | Real-time synced mobile apps |
| Scalability | Single device only | Large data, one device | Scales with hosted Postgres | Scales automatically worldwide |

Note on the AsyncStorage link: its documentation site
(react-native-async-storage.github.io) is currently returning 404, so the
link above is the official project repository, whose README is the
documentation. It describes AsyncStorage as "an asynchronous, unencrypted,
persistent key-value storage solution".

## Q5 — Decide for the Cafe

a) **Menu and prices — Supabase.** The menu is shared data: the owner
changes it once and every student must see the same menu. Supabase's ideal
use is a shared backend, so one update reaches all phones.

b) **Favourite items — AsyncStorage.** Favourites are small, personal data
that stay on the phone. AsyncStorage's ideal use is small settings, and it
works fully offline.

c) **Cart before the order is placed — SQLite.** A cart is structured data
(item, quantity, price) that lives on the phone until checkout. SQLite's
best data is structured data on one device, and it works fully offline.

d) **Confirmed orders — Firebase Firestore.** An order must reach the cafe
staff the moment it is placed. Firestore's ideal use is real-time synced
apps, so the staff see new orders instantly.

e) **Login session — AsyncStorage.** A login session is a small token kept
on the phone. AsyncStorage's ideal use is small settings and tokens, and it
works fully offline, so the student stays logged in.

### Internet down for an hour — what still works?

- **Still works:** favourites (AsyncStorage, on the phone), the cart
  (SQLite, on the phone), and the login session (AsyncStorage token on the
  phone — the student stays logged in).
- **Stops:** the menu (Supabase needs the internet, so today's prices cannot
  be fetched), and confirmed orders (Firestore cannot reach the staff, so the
  cafe cannot see new orders — the order is saved on the phone and syncs
  later, but the staff see nothing until the connection returns).

### One change so fewer things stop

Change **(a) the menu from Supabase to SQLite**. Keep a copy of the menu in
SQLite on the phone, and sync it from Supabase whenever the phone is online.
Then, when the internet is down, the student still sees the menu (yesterday's
prices) and can still order. The owner still updates the menu in Supabase;
the phone picks up the new prices the next time it is online. After this
change, only confirmed orders stop during an outage — the menu, favourites,
cart and login session all keep working.
