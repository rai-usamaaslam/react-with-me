## Props Drilling

**Props drilling** is the process of passing data from a parent component to a deeply nested child component through intermediate components.

### How It Works

```text
Parent
  ↓ props
Child
  ↓ props
Grandchild
  ↓ props
Target Component
```

* The parent has the data.
* The data is passed through props to each child.
* Intermediate components pass the props even if they don't use the data.
* The final component receives and uses the data.

### Example

```jsx
function App() {
  const username = "Ali";

  return <Parent username={username} />;
}

function Parent({ username }) {
  return <Child username={username} />;
}

function Child({ username }) {
  return <h1>Hello, {username}</h1>;
}
```

**Data flow:** `App → Parent → Child`

### Problem

Props drilling can make an application harder to maintain when data needs to pass through many components.

