Delay fetching below-the-fold or route-specific fragments with `defer-load`, or gate rendering behind a [`<n-data>`](/components/n-data) predicate using `when`.

#### Lazy-Loading Inside a Route View

When placed inside an [`<n-view>`](/components/n-view) or [`<n-view-prompt>`](/components/n-view-prompt), `defer-load` is removed automatically as soon as the route becomes active.

```html
<n-views>
  <n-view path="/pricing" page-title="Pricing">
    <n-content-include
      src="/partials/pricing-table.html"
      defer-load
    ></n-content-include>
  </n-view>
</n-views>
```

#### Conditional Loading with `when`

Combine `when` with a data provider predicate so the remote fragment is only fetched and rendered when the condition evaluates to `true`.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<n-content-include
  src="/partials/member-dashboard.html"
  when="{{session:authenticated}} == true"
></n-content-include>
```

#### Programmatic Trigger

Remove `defer-load` from JavaScript to load an include on demand (for example, when expanding a section):

```html
<n-content-include
  id="details-panel"
  src="/partials/product-specs.html"
  defer-load
></n-content-include>

<script>
  document
    .querySelector('#details-panel')
    .removeAttribute('defer-load')
</script>
```
