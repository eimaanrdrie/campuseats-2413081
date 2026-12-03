  # AI usage log

  Using AI never costs marks; a vague or missing log does.
  Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

  ## Week 1
  - **Tool(s):** ChatGPT / Codex
  - **What I asked for:** I asked for help understanding React basics, setting up a Vite project, creating functional components using JSX, and building the CampusEats interface with `Header`, `VendorCard`, `MenuItemCard`, and `Footer`.
  - **What I kept, changed or rejected, and why:** I kept the component-based structure, JSX syntax, conditional rendering for vendor availability, and `toFixed(2)` for displaying prices. I customized the restaurant information, menu items, and styling to match my own CampusEats design.
  - **One thing the AI got wrong and how I fixed it:** AI used `class` instead of `className` in JSX. I corrected it to `className` because React requires this attribute for CSS classes.

  ## Week 2
  - **Tool(s):** ChatGPT / Codex
  - **What I asked for:** I asked for help understanding React props, `useState`, rendering lists using `.map()`, moving restaurant data into `vendors.js`, selecting vendors, updating the cart count, and adding category buttons.
  - **What I kept, changed or rejected, and why:** I kept the reusable components with props, vendor and menu arrays, `useState` for selected vendors and cart items, and `.map()` for rendering lists. I adapted the data to use my own restaurant names, menu items, prices, and unique IDs. I also added category buttons for my assigned personal feature.
  - **One thing the AI got wrong and how I fixed it:** AI initially used the array index as the React `key` when rendering menu items. I changed it to `item.id` to use stable, unique keys as required by the lab specification.

  ## Week 3
  - **Tool(s):** ChatGPT / Codex
  - **What I asked for:** I asked for help understanding the Week 3 requirements, moving vendor data to a mock API, fetching it with React `useEffect`, building a cart with quantities, creating checkout validation, and filtering menu items by category.
  - **What I kept, changed or rejected, and why:** I kept the ideas for `fetch('/api/vendors.json')`, `AbortController` cleanup, cart lines shaped as `{ item, qty }`, derived totals with `reduce`, controlled checkout fields, and the category filter. I adapted the code to match my own CampusEats components, vendors, styling, and matric-number-based IDs.
  - **One thing the AI got wrong and how I fixed it:** AI first used a component named `Cart`, but the lab specification uses `CartPage`. I changed the component and import names to `CartPage` so they match the required structure.


  ## Week 4

  - **Tool(s):** ChatGPT / Codex

  - **What I asked for:** I used AI for targeted help with the Week 4 React requirements. I asked how to move the existing cart state from `App.jsx` into a Context Provider so that the header, menu pages, cart page, and orders page could access the same cart data without passing props through multiple components. I also asked how to save cart and order data with a reusable `useLocalStorage` hook, including safe `try/catch` handling for `JSON.parse()` and `localStorage.setItem()`.

    I asked for an explanation of how to change the previous single-page view state into React Router routes: `/`, `/vendor/:id`, `/cart`, `/orders`, and a catch-all not-found route. For my assigned digit-1 feature, I specifically asked how to store the selected menu category in the URL query string using `useSearchParams`, so URLs such as `/vendor/2413081-eaq-restaurant?cat=Rice` show the same filtered menu after refresh or when shared.

  - **What I kept, changed or rejected, and why:** I kept the approach of using `CartProvider` as the owner of `cart` and `orders`, because this removes unnecessary cart props from `Header`, `MenuList`, and the cart page. I kept derived `count` and `total` values instead of saving them separately, because they can always be calculated from the cart lines and cannot become out of sync.

    I kept `useVendors` for the fetch, loading, error, retry, and cleanup logic because it makes `App.jsx` only responsible for the route table. I used `useParams()` to identify the selected vendor from the route and added a “Vendor not found” result for an invalid vendor ID.

    For the category feature, I kept the selected category in `searchParams` rather than component state. Selecting Rice adds `?cat=Rice`; selecting All removes `cat` from the URL. I changed the filter code to validate the URL category against the current vendor’s categories, so an unsupported value does not break the menu.

  - **One thing the AI got wrong and how I fixed it:** The first `VendorCard` version still used the old `onSelect(vendor.id)` button behaviour from the single-page app. After routing was introduced, `HomePage` no longer supplied `onSelect`, which caused `TypeError: onSelect is not a function`. I corrected the component by replacing the button with a React Router `Link` using `to={\`/vendor/${vendor.id}\`}`. This makes each vendor card navigate directly to its own route.


  ## Week 5

  - **Tool(s):** ChatGPT / Codex

  - **What I asked for:** I asked for help understanding the Week 5 Firebase Authentication requirements and integrating Firebase into my existing CampusEats application. I asked how to configure Firebase using environment variables in `.env.local` without committing the configuration file to Git.

    I also asked how to implement `AuthContext`, `AuthProvider`, and the `useAuth` hook to share authentication state across components. This included email and password registration, login, Google sign-in, logout, authentication state monitoring using `onAuthStateChanged`, and displaying friendly authentication error messages.

    I asked how to implement protected routes for `/cart` and `/orders` so that unauthenticated users are redirected to the login page and returned to their originally requested page after successful authentication.

    For my assigned digit-1 personal feature, I asked how to extend my Week 4 category filter to remember each signed-in user's preferred category using the existing `useLocalStorage` hook.

  - **What I kept, changed or rejected, and why:** I kept the Firebase configuration in `.env.local` and used `import.meta.env` to access the configuration values instead of hardcoding them in `firebase.js`.

    I kept the `AuthProvider` architecture because it follows the same Context Provider pattern as my Week 4 `CartProvider`. I used `onAuthStateChanged` with a cleanup function to monitor authentication changes and a `loading` state to wait for Firebase to determine whether a user is signed in.

    I kept the `ProtectedRoute` component using `Navigate`, `Outlet`, and `useLocation` to restrict access to the cart and orders pages while allowing guests to browse vendors and menu items. I also retained the original destination using the router's location state so users could return to their requested page after logging in.

    I used `authErrors.js` to convert Firebase authentication error codes into understandable messages. I updated the header to display the signed-in user's name or email and provide a logout button while maintaining my existing CampusEats design and functionality.

    For my personal feature, I extended the existing category filter to store each user's preferred category using the local storage key `ce-category-<uid>`. I retained the category validation from Week 4 and used “All” as the default category for guests without saving their preferences.

  - **One thing the AI got wrong and how I fixed it:** AI initially suggested using a single local storage key, `ce-category`, to save the selected menu category. However, this would cause different users on the same browser to share the same category preference, which does not meet the Week 5 personal feature requirements.

    I corrected this by including the authenticated user's Firebase UID in the storage key using `ce-category-${user.uid}`. I also changed the logic so that unauthenticated users use the default category, “All”, without saving their preferences. This allows each registered user to maintain their own category preference independently, including after refreshing the page or switching accounts.


  ## Week 6

  - **Tool(s):** ChatGPT / Codex

  - **What I asked for:** I asked for help understanding the Week 6 Cloud Firestore requirements and migrating my existing CampusEats application from local JSON data and localStorage to a cloud database. I asked how to structure Firestore collections, documents and subcollections for vendors, menu items and orders.

    I also asked how to create a services layer using `src/services/vendors.js` and `src/services/orders.js` to separate Firestore operations from React components. This included seeding existing restaurant and menu data from `vendors.json`, implementing real-time listeners using `onSnapshot()`, and completing the five TODOs in the lab sheet.

    For order management, I asked how to group cart items by vendor, create multiple orders using `writeBatch()`, retrieve orders belonging to the signed-in student, display live order status updates, change pickup times and cancel orders.

    For my assigned digit-1 personal feature, I asked how to migrate my existing category filter from client-side JavaScript filtering to Firestore queries using `where('category', '==', category)`.

  - **What I kept, changed or rejected, and why:** I kept the services layer approach because it separates database operations from UI components and makes the code easier to maintain. I used `seedDemoData()` to transfer my existing EAQ Restaurant and other vendor data into Firestore while preserving their original document IDs.

    I replaced the previous `fetch()` approach in `useVendors` with `onSnapshot()` and introduced `useVendor` to subscribe to individual vendor documents and their menu subcollections. I kept the unsubscribe cleanup functions inside `useEffect` to stop unnecessary listeners when components unmount.

    I kept the cart in localStorage but moved placed orders to the Firestore `orders` collection, as required by the lab. I used `writeBatch()` to create one order per vendor and `serverTimestamp()` to record the order creation time. I also used `useMyOrders` to retrieve the authenticated student's orders by matching their Firebase UID with the `studentUid` field.

    I implemented the order status tracker using the four stages: Received, Preparing, Ready and Collected. I kept the change pickup time and cancel order actions available only when the order status is Received. I used the existing Firestore listeners to update the Orders page automatically instead of manually updating the orders state after each operation.

    For my personal feature, I replaced client-side category filtering with a Firestore query using `query(menuRef, where('category', '==', category))`. When the user selects All, the query runs without the `where()` condition. I preserved my existing category buttons, restaurant information and CampusEats design.

    I also used ChatGPT to review my Week 6 reflection answers and check the three required M2 screenshots against the lab requirements.

  - **One thing the AI got wrong and how I fixed it:** AI initially retained the previous client-side category filtering approach using JavaScript's `.filter()` method after retrieving all menu items from Firestore. Although this displayed the correct menu items, it did not meet the Week 6 personal feature requirement to perform filtering directly within the Firestore query.

    I corrected this by moving the category filtering logic into `src/services/vendors.js` and using `query(menuRef, where('category', '==', category))` when a specific category is selected. When All is selected, I use the menu collection reference without the category condition. This makes the filtering operation happen at the database query level rather than after retrieving the menu items.

    ## Week 7

  - **Tool(s):** ChatGPT / Codex

  - **What I asked for:** I asked for help understanding the Week 7 requirements for role-based access control, Firestore Security Rules, vendor management and administrator approval. I asked how to extend my existing Firebase Authentication implementation to support three user roles: student, vendor and admin.

    I also asked how to create user profiles in Firestore, extend `AuthProvider` to retrieve user roles, implement the `RoleRoute` component and create a reusable `useSubscription` hook for real-time Firestore listeners.

    For the vendor workflow, I asked how to implement vendor applications, administrator approval, the vendor dashboard, menu management and real-time order status updates.

    I also asked for help understanding Firestore Security Rules, particularly how to restrict users from changing their own roles, modifying another vendor's menu or accessing another student's orders.

    For my assigned digit-1 personal feature, I asked how to allow vendors to assign categories to menu items through the dashboard while restricting students from modifying the category field.

  - **What I kept, changed or rejected, and why:** I kept the existing Firebase Authentication and Firestore services architecture from Weeks 5 and 6. I extended the authentication context to include user profiles and roles stored in the `users/{uid}` collection.

    I kept the `RoleRoute` approach to control access to the vendor dashboard and administrator page. However, I also used Firestore Security Rules because hiding buttons or restricting React routes alone does not provide database-level security.

    I kept the reusable `useSubscription` hook to handle real-time data subscriptions and listener cleanup. I used the vendor ownership field `ownerUid` to associate EAQ Restaurant with its vendor account and `vendorOwnerUid` to associate orders with their respective vendor.

    I implemented the vendor dashboard with incoming orders, order status controls, menu item availability, item deletion and a form for adding new menu items. I retained my existing restaurant data, category filtering functionality and CampusEats interface.

    For my personal feature, I included the category field in the vendor dashboard's menu form and used Firestore Security Rules to restrict unauthorized menu modifications.

    I also used ChatGPT to review my Week 7 reflection answers and guide me through the Firebase Rules Playground. I tested an allowed order read, a denied menu price update and a denied menu category update. I captured the results and the EAQ Restaurant vendor dashboard as evidence for my M2 report.

  - **One thing the AI got wrong and how I fixed it:** During the Rules Playground testing, AI initially assumed that the Firebase UID taken from my order document would be suitable for testing student-level restrictions. However, the first simulated menu price update returned “Simulated write allowed” instead of the expected denied result.

    I learned that having a valid Firebase UID does not necessarily mean that the account has the correct permissions for a particular security test. I reviewed the authentication and permission requirements and repeated the menu price update simulation until it returned “Simulated write denied”.

    I then repeated the test using the `category` field with the value `Noodles`, which also returned “Simulated write denied”. This helped me understand the importance of testing security rules using the appropriate user identity and permissions instead of relying only on the application's interface.

    ## Week 8

  - **Tool(s):** ChatGPT / Codex

  - **What I asked for:** I asked for help understanding React performance optimization using `memo`, `useCallback` and `useMemo` to reduce unnecessary component re-renders in my CampusEats application. I also asked how to implement lazy loading using `React.lazy()` and `Suspense` for the vendor dashboard, admin page and seed page.

    I asked how to configure Vitest and React Testing Library, separate checkout validation into a pure function, and write unit and component tests for checkout validation, menu item cards and protected routes. This included understanding the Arrange, Act and Assert testing approach and mocking Firebase Authentication during component testing.

    For my assigned digit-1 personal feature, I asked how to extract the category filtering logic into `features.js` and write tests for specific category selection, All and unknown categories.

    I also asked how to configure Firebase Hosting, generate a production build and configure single-page application rewrites to support React Router navigation on the deployed website.

  - **What I kept, changed or rejected, and why:** I kept the existing CampusEats architecture and applied `memo` to `MenuItemCard`, `useCallback` to cart operations and `useMemo` to the cart context value. These changes help reduce unnecessary rendering and recalculation when component properties or dependencies remain unchanged.

    I used lazy loading for `DashboardPage`, `AdminPage` and `SeedPage` because these pages are not needed during normal student browsing. I used `Suspense` with a loading component to display feedback while these pages are being loaded.

    I separated checkout validation into `validation.js` to make the validation logic reusable and independently testable. I kept the mocked `useAuth` hook in the protected route tests so that the tests could run without connecting to the actual Firebase Authentication service.

    For my personal feature, I retained the existing Firestore category query and extracted reusable category filtering logic into `features.js`. I included tests for normal category selection, All and an unknown category to cover normal behaviour and edge cases.

    I ran `npm run test:run` and successfully passed all 11 tests across four test files:

    - `validation.test.js` - 3 tests.
    - `MenuItemCard.test.jsx` - 3 tests.
    - `ProtectedRoute.test.jsx` - 2 tests.
    - `features.test.jsx` - 3 tests.

    For deployment, I configured Firebase Hosting to use the `dist` directory and added the rewrite to `index.html` in `firebase.json`. I retained the existing Firestore Security Rules, authentication functionality, vendor management and restaurant data. I successfully deployed my application at https://campuseats-2413081.web.app.

  - **One thing the AI got wrong and how I fixed it:** AI initially suggested using the reference application's button labels directly in the component tests without checking whether they matched my existing CampusEats interface. This could cause tests to fail because React Testing Library searches for elements using their accessible names.

    I corrected the test queries to match the actual button labels and rendered elements in my application instead of changing the interface to match the generated tests. I then ran `npm run test:run` to verify the implementation, and all 11 tests passed successfully. This helped me understand that automated tests should reflect the actual behaviour and interface of the application rather than assumptions made from a reference implementation.