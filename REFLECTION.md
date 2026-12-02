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

