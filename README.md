# Shopping App - React Hooks State Lab

A React + Vite shopping app built with `useState`. It implements the three
required interactions from the lab:

1. A light/dark mode toggle.
2. Add-to-cart buttons with cart messages.
3. Category filtering with a dropdown.

**Repository:** <https://github.com/asmanmustafa/react-hooks-state-lab>

This repository is a fork of the official starter:
[`learn-co-curriculum/lab-react-hooks-state`](https://github.com/learn-co-curriculum/lab-react-hooks-state).

## AI assistance disclosure

AI assistance was used to help develop parts of this lab, including code
suggestions, component structure, styling, and documentation. This assistance was
not disclosed in the original submission. I am responsible for the final code and
am documenting the assistance here for transparency. The final implementation
runs locally and all four tests pass.

## Clone and run

```bash
git clone https://github.com/asmanmustafa/react-hooks-state-lab.git
cd react-hooks-state-lab
npm install
npm run dev
```

Open the local URL printed by Vite.

```bash
npm test        # Jest + React Testing Library
npm run build   # production build
```

---

## Task 1: Define Project Needs and Goals

### Project goal

Build a small shopping app that demonstrates state management and event handling
with React hooks. The app starts with a static product list and becomes dynamic
through three independent pieces of state: the selected theme, the cart, and the
selected category.

### User stories

1. As a shopper, I want to switch between light and dark mode so that the app is
   comfortable to use in different lighting.
2. As a shopper, I want to add a product to my cart so that I can keep track of
   what I intend to buy.
3. As a shopper, I want to filter products by category so that I only see the
   items I am interested in.
4. As a shopper, I want to see a cart total so that I know how many items I have
   added.

### Required features and acceptance criteria

| Feature | Acceptance criteria |
| --- | --- |
| **Dark mode toggle** | Clicking the button switches the label between **Toggle Dark Mode** and **Toggle Light Mode**. The app container switches between the `light` and `dark` theme classes, changing its background and text colors. |
| **Add to cart** | Each product card has an **Add to Cart** button. Clicking it adds that product to the cart, which displays **`<product> is in your cart.`** - for example, **Milk is in your cart.** |
| **Category filter** | The dropdown contains **All**, **Fruits**, and **Dairy**. Selecting a category renders only products in that category. |
| **Empty filter state** | If no products match, the list displays **No products available in this category.** |
| **Cart total (bonus)** | The cart displays the number of unique products it contains. |

### Scope

In scope:

- State and event handling with `useState`.
- A controlled category dropdown.
- A cart that stores selected products and renders a message per item.
- A CSS theme driven by a class on the app container.

Out of scope:

- A backend, authentication, or checkout.
- Persisting the cart or theme after a refresh.
- Product quantities, editing, or removing cart items.
- Custom Material UI components - the optional challenge is not required for the
  four automated tests.

---

## Task 2: Design and Develop the Code

### Component hierarchy

```text
App
|-- DarkModeToggle
|-- ProductList
|   |-- ProductCard (Apple)
|   `-- ProductCard (Milk)
`-- Cart
```

### State ownership

| State | Owner | Purpose |
| --- | --- | --- |
| `isDarkMode` | `App` | Switches the app between the light and dark theme. |
| `cartItems` | `App` | Stores the unique products added to the cart. |
| `selectedCategory` | `App` | Holds the current dropdown value. |

`App` is the single source of truth for shared state. It passes data and callbacks
down as props:

- `DarkModeToggle` receives `isDarkMode` and `onToggle`.
- `ProductList` receives the already-filtered `products` plus `onAddToCart`.
- `ProductCard` receives one `product` and the `onAddToCart` callback.
- `Cart` receives the `items` array.

### Event and data flow

1. **Theme** - `DarkModeToggle` calls `onToggle` on click. `App` flips
   `isDarkMode`, updates the button label, and applies `app light` or `app dark`.
2. **Cart** - `ProductCard` calls `onAddToCart(product)` on click. `App` checks
   whether the product is already in `cartItems`; if not, it appends it. `Cart`
   renders one **`<product> is in your cart.`** line per item and a total.
3. **Filter** - the `<select>` calls `setSelectedCategory` in its `onChange`.
   `App` derives `filteredProducts` from `sampleProducts` and passes only the
   matching products to `ProductList`.

### Data model

`src/components/ProductList.jsx` exports the starter data:

```js
{ id: 1, name: "Apple", price: "$1.00", category: "Fruits", inStock: true },
{ id: 2, name: "Milk",  price: "$2.50", category: "Dairy",  inStock: false }
```

Each product needs a unique `id` for React keys and cart de-duplication, a `name`,
a `price`, a `category`, and an `inStock` flag.

### Styling

- `src/App.css` defines the `.app.light` and `.app.dark` themes, including the
  background, text color, and card colors.
- The theme transition is animated with `transition: background-color 0.3s,
  color 0.3s`.
- `src/styles/ProductCard.module.css` styles the product cards.
- The layout is responsive down to a 390px viewport.

### Project structure

```text
react-hooks-state-lab/
|-- public/
|-- src/
|   |-- __tests__/
|   |   `-- indexTest.js
|   |-- components/
|   |   |-- Cart.jsx
|   |   |-- DarkModeToggle.jsx
|   |   |-- ProductCard.jsx
|   |   `-- ProductList.jsx
|   |-- styles/
|   |   `-- ProductCard.module.css
|   |-- App.css
|   |-- App.jsx
|   |-- index.css
|   `-- main.jsx
|-- .babelrc
|-- index.html
|-- jest.config.json
|-- package.json
|-- package-lock.json
`-- vite.config.js
```

### Implementation highlights

- `App` owns all three state variables; child components remain presentational.
- The filtered list is **derived** during render, so it always matches the
  current category.
- Adding the same product twice does not create duplicate cart entries.
- The cart starts with an empty state and shows a total once items are added.
- The dark theme changes the entire app container, not only the button.

---

## Task 3: Test and Refine

### Automated tests

```bash
npm test
```

Result:

```text
Test Suites: 1 passed, 1 total
Tests:       4 passed, 4 total
```

| Test | What it verifies |
| --- | --- |
| `toggles dark mode on button click` | The toggle exists, changes to **Light** on the first click, and back to **Dark** on the second click. |
| `filters products by category` | Selecting **Fruits** shows Apple and hides Milk. |
| `displays message when no products match filter` | A non-matching category shows **No products available in this category.** |
| `adds items to cart` | Clicking Apple and Milk renders **Apple is in your cart.** and **Milk is in your cart.** |

### Manual browser verification

I ran the app against the Vite dev server and checked it in Chrome:

- The initial button reads **Toggle Dark Mode** and the app uses the light theme.
- Clicking it changes the label to **Toggle Light Mode** and the background
  changes from white to dark (`rgb(31, 36, 48)`).
- **Fruits** shows only Apple; **Dairy** shows only Milk; **All** restores both.
- Adding Milk displays **Milk is in your cart.** with **Total items: 1**.
- Adding Milk a second time does not duplicate it in the cart.
- At 390px there is no horizontal overflow, and the browser console reports no
  errors.

### Build

```bash
npm run build
```

The production build completes successfully and writes `dist/`.

### Refinements

- De-duplicated cart additions by checking the product `id`.
- Added a clear empty-category message.
- Applied the theme class to the whole app container and animated the transition.
- Kept the filter as derived state so the visible list and dropdown never drift
  out of sync.

### Debugging notes

The tests query the toggle by accessible role and name (`/toggle/i`), the
dropdown by `role="combobox"`, and product buttons by
`data-testid="product-<id>"`. The implementation keeps those accessible names and
test ids stable.

---

## Task 4: Document and Maintain

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm test` | Run the Jest + Testing Library suite once. |
| `npm run build` | Create the production build in `dist/`. |

### Maintaining the app

- **Add a product:** extend `sampleProducts` in `src/components/ProductList.jsx`
  with a unique `id`, `name`, `price`, `category`, and `inStock` value.
- **Add a category:** add an `<option>` in `App.jsx` and use the same category
  string in the product data.
- **Change the theme:** edit `.app.light` and `.app.dark` in `src/App.css`.
- **Change cart behavior:** update `handleAddToCart` in `App.jsx`. If quantities
  are added later, store a `quantity` field and render it beside the cart message.
- **Update tests:** add cases to `src/__tests__/indexTest.js` using Testing
  Library queries rather than implementation details.

### Future improvements

- Persist the theme and cart with `localStorage`.
- Add quantity controls and a remove-from-cart action.
- Load products from an API instead of the local `sampleProducts` array.
- Add loading and error states for that API.
- Customize Material UI components for the optional challenge.

### Submission checklist

- [x] Forked from the official starter.
- [x] Code pushed to `main`.
- [x] All four Jest tests pass.
- [x] Production build passes.
- [x] README documents Tasks 1-4 and the test results.
- [ ] Submit the repository through Canvas/CodeGrade.

---

## Instructions and rubric alignment

| Requirement | Evidence |
| --- | --- |
| **Dark mode toggle** | `App` owns `isDarkMode`; `DarkModeToggle` renders **Toggle Dark Mode** / **Toggle Light Mode** and `App` applies the matching theme class. |
| **Add to cart** | `App` owns `cartItems`; each `ProductCard` has an **Add to Cart** button; `Cart` renders **`<product> is in your cart.`** |
| **Category filter** | `App` owns `selectedCategory`; the controlled `<select>` updates it with `onChange`; `ProductList` receives only matching products. |
| **Run pre-written Jest tests** | `npm test` passes 4/4 tests. |
| **Debug failing tests** | Component names, accessible labels, and `data-testid` attributes match the test expectations. |
| **Challenge: CSS theme** | `.app.light` and `.app.dark` change the app background, text, and card colors. |
| **Challenge: Material UI** | Optional; the app uses plain CSS so the required tests stay deterministic. |

## Author

**Asman Mustafa** - [github.com/asmanmustafa](https://github.com/asmanmustafa)

Built for the Moringa School React hooks state lab.
