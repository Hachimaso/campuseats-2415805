Live URL: https://campuseats-2415805.web.app



# Week 1 reflection

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
Imperatively means to write step-by-step intructions. Find elements, add and remove classes, update, and append children manually.

2. Why must a component name start with a capital letter?
Because JSX uses the capitalisation to distinguish custom components from standard HTML elements.

3. What does a fragment <>...</> do, and why not just use a "<div>"?
It allows you to group a list of children without adding extra DOM nodes to the HTML output. Sometimes using "<div>" causes layouts to be broken.

4. Name one benefit of splitting the UI into small components.
Main benefit is its reusability. Writing it as a small component so that it could be resused across multiple parts of the application.

# Week 2 Reflection

# Week 3 Reflection

# Week 4 Reflection

# Week 5 Reflection

# Week 6 Reflection

1. Explain, step by step, what happens from the moment you click
Place order until the new order appears on your Orders page.
Name the functions in your own code that run, and say why you
never call setOrders yourself.
// The moment I click "Place order", the site redirects me to the orders page, displaying the item that I ordered. As it does that, the database in Firestore (creates if it isn't created beforehand and) updates the "orders" collection. The collection now stores the order inside it, which also has all the information stored as "fields". Such as itemId, name, price, mahallah, pickupTime, etc..

2. Why is orders a top-level collection, and why does each order
copy vendorName and each item’s name and price instead of
storing only IDs?
//"orders" is a top-level collection so that both a student (studentUid) and a vendor (vendorId) can fetch all of their relevant orders in a single, simple query without needing complex collection-group queries across nested subcollections. Top-level collections make Firestore Rules much more cleaner, allowing separate read and write permissions for orders without affecting vendor/menu documents. Each order copies vendorName, item name, item price instead of storying IDs only for two reasons, historical accuracy as like price and names can change later, these fields preserves an accurate receipt of what had actually paid at that moment. Other than that, it is for read efficiency since NoSQL databae like Firestore stores these values directly on the order document lets the Orders page render complete order details in a single read.

3. Your personal feature: which Firestore path and fields hold its
data, and which line of your code reads it? Paste that line.
//Firestore path: vendors/{vendorId}/menu/{itemId} (specifically queried across the menu collection group)

Fields: special (boolean set to true) and specialEndsAt (a Firestore Timestamp indicating when the daily special expires)

Line of code that reads it:

Querying the special document (src/services/vendors.js):
const q = query(collectionGroup(db, 'menu'), where('special', '==', true))

Reading the countdown timestamp (src/components/SpecialBanner.jsx):
const diff = specialEndsAt.toMillis() - Date.now()

# Week 7 Reflection

1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.
//```javascript
match /orders/{orderId} {
  allow read: if signedIn() && (resource.data.studentUid == request.auth.uid
                             || resource.data.vendorOwnerUid == request.auth.uid || isAdmin());

  allow create: if signedIn()
                && request.resource.data.studentUid == request.auth.uid
                && request.resource.data.status == 'Received'
                && request.resource.data.vendorOwnerUid == vendorOwner(request.resource.data.vendorId);

  allow update: if signedIn()
                && resource.data.vendorOwnerUid == request.auth.uid
                && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['status']);

  allow update: if signedIn()
                && resource.data.studentUid == request.auth.uid
                && resource.data.status == 'Received'
                && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['pickupTime']);

  allow delete: if signedIn()
                && resource.data.studentUid == request.auth.uid
                && resource.data.status == 'Received';
}

- The allow read rule restricts order visibility so that only signed-in users whose UID matches the order's studentUid or vendorOwnerUid, or users with an admin role, can view the document.
- For allow create, a signed-in student can only submit an order under their own studentUid, with the initial status strictly set to 'Received', and a vendorOwnerUid that matches the actual owner stored in that vendor's document.
- The first allow update rule lets only the stall's owner (vendorOwnerUid) modify the order, while affectedKeys().hasOnly(['status']) stops them from altering prices, items, or customer details.



2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?
//

- A user can read their own profile document and admins can read any profile (isUser(uid) || isAdmin()). On creation, a user can only initialize their own document with role == 'student', and on update they cannot change their role field unless they are an admin; only admins can delete user documents.
- Anyone can read stalls where approved == true, while unapproved stalls can only be read by the applicant (ownerUid) or an admin. Signed-in users can create a vendor application only if they set ownerUid to their own UID and approved to false. Stall owners can update their own vendor details (such as isOpen) without altering approved or ownerUid, whereas only admins can approve stalls or delete them.
- Anyone can read menu items (allow read: if true), including via the collectionGroup query for the Daily Special banner. Only the stall's vendorOwner(vendorId) or an admin can create, update, or delete menu items (including price, available, special, and specialEndsAt).
- Only the ordering student (studentUid), the fulfilling vendor (vendorOwnerUid), or an admin can read an order. Students can create orders with status == 'Received' and can only update pickupTime or delete the order while its status remains 'Received', while vendors can only update the status field.

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?
//

Hiding vendor or admin buttons in React with conditional rendering or RoleRoute only changes what appears in the user interface—it does not protect the underlying Firestore database. Because the Firebase configuration and Firestore SDK run client-side in the user's browser, any student can open Chrome DevTools (F12) and execute updateDoc() or deleteDoc() directly against any collection path.


## Week 8

### 1. My Tests (What They Check and What Bugs They Catch)

* **`validation.test.js` (`validateCheckout`):** This unit test checks that a complete order returns no errors, an empty form reports all three missing fields (`name`, `mahallah`, `pickupTime`), and an out-of-hours pickup time like `23:15` is rejected with the opening-hours message. It catches regressions in the pure checkout validation logic—such as accidentally changing the opening hours boundary from `07:00`–`22:00` or breaking the required-field checks—before a user can submit an invalid order[cite: 8].
* **`MenuItemCard.test.jsx` (`MenuItemCard`):** This component test verifies that the item name and price render with two decimals (e.g., `RM 7.50`), clicking **Add to cart** calls `addToCart` with the exact item object (using a mocked `useCart` hook), and a sold-out item disables the button. It catches UI regressions such as broken currency formatting, a disconnected click handler, or allowing students to add unavailable food to their cart[cite: 9].
* **`ProtectedRoute.test.jsx` (`ProtectedRoute`):** This routing test mocks `useAuth` to verify that a guest (`user: null`) trying to visit `/orders` is redirected to the login page, while a signed-in user sees the orders page. It catches authentication guard bugs where unauthenticated visitors could accidentally reach protected routes or signed-in users get trapped in a redirect loop[cite: 10].
* **`features.test.js` (`formatRemaining` — Daily Special Countdown):** Using `vi.useFakeTimers()` to lock the system clock, this test checks three cases: `2h 5m 0s remaining`, under one minute (`0h 0m 45s remaining`), and an expired timestamp returning `"Offer ended"`. It catches time-math errors (like off-by-one hours/minutes or showing negative countdown values) on the Daily Special banner.

### 2. Deployment Steps, Live URL, and One Problem Fixed

To deploy CampusEats, I installed `firebase-tools`, signed in with `firebase login`, and ran `firebase init hosting` selecting my existing `campuseats-2415805` project, setting `dist` as the public directory, and enabling the single-page app rewrite (`"source": "**", "destination": "/index.html"`) in `firebase.json` alongside `"firestore": { "rules": "firestore.rules" }`. I then added `"deploy": "npm run build && firebase deploy"` to `package.json` and ran `npm run deploy`, which built the Vite production bundle with separate lazy-loaded chunks (`DashboardPage`, `AdminPage`, `SeedPage`) and uploaded both the app and security rules to Firebase Hosting. My live URL is `https://campuseats-2415805.web.app`, and deep links like `/orders` load directly because of the rewrite rule. One problem I hit during deployment was a missing `"build"` script in `package.json` when running `npm run deploy`, followed by a white screen on the live site showing `ReferenceError: values is not defined`; I fixed both by restoring `"build": "vite build"` in `package.json` and cleaning up the stray `validateCheckout(values)` call in `CheckoutForm.jsx` before redeploying.

### 3. One Decision From Weeks 5–8 I Would Make Differently

If I were starting Weeks 5–8 over, I would design the Firestore schema with `approved` and `ownerUid` fields and write `src/services/` exports consistently from the very beginning instead of retrofitting them in Week 7. Waiting until Week 7 to introduce `where('approved', '==', true)` caused my existing Week 6 vendors to disappear until I re-ran `seedDemoData`, and refactoring `vendors.js` accidentally dropped `subscribeToSpecial`, which broke the homepage until I restored it. Planning the full role-based schema and keeping a checklist of shared service exports up front—along with setting up Vitest unit tests earlier—would have saved time debugging missing exports and broken builds across weeks.