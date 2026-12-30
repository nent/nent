# Session Action Listener

The Session Action Listener writes data to session storage.

## Topic: `session`

```html
<n-action-activator activate="...">
  <n-action
    topic="session"
    command="<command>"
    data-(key)="(value)"
  ></n-action>
</n-action-activator>
```

## Commands

### `set-data`

This command sets data in session storage.

Arguments:

- **(key:value)[]**\
  All other key-values pairs will be passed to the data provider.

```html
<n-action-activator activate="...">
  <n-action
    topic="session"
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
    topic="session"
    command="set-data"
    data-(key)=""
  ></n-action>
</n-action-activator>
```
