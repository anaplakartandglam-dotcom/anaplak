# Non-www canonical host redirect (nginx)

The canonical host is **https://anaplakartandglamsalon.com** (no `www`).
`next.config.mjs` also ships a host-based 301 for `www`, so the redirect works even
if the server config cannot be changed. Prefer the nginx rule below because it
answers before the request reaches Node and it also covers `http://` in one hop.

## 1. One-hop HTTP → HTTPS for both hosts

Add or replace the port 80 server block:

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name anaplakartandglamsalon.com www.anaplakartandglamsalon.com;

    return 301 https://anaplakartandglamsalon.com$request_uri;
}
```

## 2. www → non-www on HTTPS

Keep the existing `ssl_certificate` / `ssl_certificate_key` lines for the www
certificate. The certificate must cover `www.anaplakartandglamsalon.com`,
otherwise the browser shows a TLS warning before the redirect is served.

```nginx
server {
    listen 443 ssl;
    listen [::]:443 ssl;
    http2 on;
    server_name www.anaplakartandglamsalon.com;

    ssl_certificate     /path/to/fullchain.pem;
    ssl_certificate_key /path/to/privkey.pem;

    return 301 https://anaplakartandglamsalon.com$request_uri;
}
```

`$request_uri` keeps the path **and** the query string.

## 3. Canonical HTTPS block

Leave the existing `server_name anaplakartandglamsalon.com;` block serving the app.
Do not add a second redirect there.

## Verify after deploy

```bash
curl -sI https://www.anaplakartandglamsalon.com/about \
  | grep -Ei "^(HTTP|location)"

curl -sI http://anaplakartandglamsalon.com/ \
  | grep -Ei "^(HTTP|location)"
```

Expected: a single `301` whose `location` is
`https://anaplakartandglamsalon.com/about` and
`https://anaplakartandglamsalon.com/` respectively.
