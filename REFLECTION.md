# Week 1 reflection
1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
Answer:Imperative programming means manually telling the browser how to update the UI step by step. Declarative programming in React means describing what the UI should look like, and React handles the updates when data changes.

2. Why must a component name start with a capital letter?
Answer:React uses capital letters to distinguish custom components from normal HTML elements. For example, <Header /> is a React component, while <header> is an HTML element.

3. What does a fragment <>...</> do, and why not just use a <div>?
Answer:A fragment groups multiple elements without adding an extra element to the DOM. Unlike a <div>, it keeps the HTML structure cleaner and avoids unnecessary layout changes.

4. Name one benefit of splitting the UI into small components.
Answer:Small components make code easier to maintain and reuse because each component handles a specific part of the UI.


## Week 6

### 1. What happens when I place an order?

When I click Place order, `CheckoutForm` checks my name, mahallah and pickup time. If the details are valid, it calls `handlePlaceOrder` in `CartPage`. That function calls `placeOrders`, which groups my cart items by vendor and writes one order per vendor to Firestore using `writeBatch()` and `serverTimestamp()`. After the write succeeds, `clearCart()` clears my cart and I am redirected to the Orders page. The `useMyOrders` hook listens for my orders through `subscribeToMyOrders`, which uses `onSnapshot()` to receive real-time updates from Firestore. I do not need to call `setOrders()` manually when placing an order because the Firestore listener automatically receives the updated data and updates the orders state.

### 2. Why are orders stored this way?

Orders are stored in a top-level collection so they can be queried independently of the vendor documents. Each order includes the student's ID (`studentUid`) and the vendor's ID (`vendorId`), which makes it easier to retrieve orders belonging to a specific student or vendor. Each order also copies the vendor name and the item names and prices at the time of purchase. This means the order can still show what was purchased even if the vendor changes the menu, item names or prices later. It also avoids having to retrieve additional vendor and menu documents whenever the Orders page is displayed.

### 3. My personal feature

My assigned personal feature is filtering menu items by category. Menu items are stored at `vendors/{vendorId}/menu/{itemId}`, and each item has a `category` field. My selected category is saved in the `category` field at `preferences/{uid}` in Firestore, allowing my preference to be retained across different browsers. Instead of retrieving all menu items and filtering them in JavaScript, I use a Firestore query to retrieve only items belonging to the selected category. When I select “All”, the `where()` condition is removed so that all menu items are displayed. The following line in `src/services/vendors.js` filters the menu directly in Firestore:

query(menuRef, where('category', '==', category))



## Week 7

### 1. Explain one rule from firestore.rules.

The following rule controls who can modify menu items in Firestore:

```js
match /menu/{itemId} {
  allow read: if true;
  allow write: if isAdmin() || (signedIn() &&
    vendorOwner(vendorId) == request.auth.uid);
}
```

The `match /menu/{itemId}` line identifies the menu documents belonging to a vendor. The `allow read: if true` condition allows everyone, including guests, to view menu items. The `isAdmin()` condition allows administrators to modify menu items. The `signedIn()` condition checks whether the user is authenticated. The `vendorOwner(vendorId) == request.auth.uid` condition checks whether the signed-in user owns the restaurant. If a student or another vendor attempts to modify a menu item belonging to a restaurant they do not own, Firestore denies the request.

### 2. Who can read and write each Firestore collection?

For the `users` collection, users can read and update their own profiles, but only administrators can change their roles or delete profiles. New users can create their own profiles with the default student role. For the `vendors` collection, everyone can read approved restaurants, while administrators and restaurant owners can also read the relevant unapproved restaurants. Restaurant owners can update their own restaurant information but cannot change its approval status or ownership, while administrators can manage all vendor documents. For the `menu` subcollection, everyone can read menu items, but only the restaurant owner or an administrator can add, update or delete them. For the `orders` collection, students can read their own orders, vendors can read orders belonging to their restaurants, and administrators can read all orders. Students can create their own orders with the initial Received status and can only change the pickup time or cancel an order while it is still Received. Vendors can update only the status field of orders belonging to their restaurants.

### 3. Why is hiding vendor buttons in React not enough?

Hiding vendor buttons in React only controls what users can see on the interface. A student could still open the browser developer tools and attempt to call Firestore functions such as `updateDoc()` directly without using the buttons. The `RoleRoute` component controls access to role-specific pages but does not provide database-level security. Firestore Security Rules provide the actual protection by checking authentication, ownership and access conditions for every database request. For example, when a student attempts to change a menu item's price or category, Firestore checks whether the student owns the restaurant or is an administrator. If neither condition is satisfied, Firestore rejects the request with a `permission-denied` error. This protects the database even when someone attempts to bypass the React interface.