# Storage Action Listener

The Storage Action Listener writes data to browser storage.

## Topic: `storage`

```html
<n-action-activator activate="...">
  <n-action
    topic="storage"
    command="<command>"
    data-(key)="(value)"
  ></n-action>
</n-action-activator>
```

## Commands

### `set-data`

This command sets the data in storage.

Arguments:

- **(key:value)[]**\
  All other key-values pairs will be passed to the data provider.

```html
<n-action-activator activate="...">
  <n-action
    topic="storage"
    command="set-data"
    data-(key)="(value)"
  ></n-action>
</n-action-activator>
```

### Clear a value

There is no command to remove data. To clear a value, send `set-data` with an empty value. Expressions treat it as not set.

```html
<n-action-activator activate="...">
  <n-action
    topic="storage"
    command="set-data"
    data-(key)=""
  ></n-action>
</n-action-activator>
```
