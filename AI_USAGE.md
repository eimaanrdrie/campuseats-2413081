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
