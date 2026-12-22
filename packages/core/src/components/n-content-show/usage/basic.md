Conditionally show or hide child elements using a data predicate expression in the `when` attribute.

#### Boolean Predicates

```html
<n-content-show when="true">
  <p>This content is visible.</p>
</n-content-show>

<n-content-show when="false">
  <p>This content is hidden.</p>
</n-content-show>
```

#### Expressions and Data Tokens

```html
<n-content-show when="1 in [1,2]">
  <p>Shown because 1 is in the array.</p>
</n-content-show>

<n-content-show when="3 in [1,2]">
  <p>Hidden because 3 is not in the array.</p>
</n-content-show>

<n-content-show when="{{session:loggedIn}} == true">
  <p>Welcome back, {{session:name}}!</p>
</n-content-show>
```
