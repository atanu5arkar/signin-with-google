The ability to _log in_ using one's Google account is among the most sought after features in any web application. 
But from an implementation perspective, especially for first timers, it is hours of sifting through _googly_ documentation 
and trying to figure it out&mdash;grunt work.

Well, I'm offering some peace in the form of a self-sufficient React Component. It renders a fully customizable `<button>`
that is hooked up to all the necessary OAuth 2.0 niceties to procure an access token from the Google Authorization Server.

## Usage Example

```jsx
<SignInWithGoogle
      clientId="15xx241701-cg2tflxxxxhfes0atan7xxx88m8.apps.googleusercontent.com"
      redirectUri="http://localhost:5173"
      callbackFn={(token) => console.log(token)}
      className="font-medium"
>
    Continue with Google
</SignInWithGoogle>
```

## Recommendation

Generally, people send the access token to a backend API to extract user info and establish a login session. Although there
are client libraries available for different languages, they are not _really_ needed. One can just hit Google's OIDC endpoint to retrieve the same JSON payload:

```python
# Fetch user data
res = httpx.get(
    url="https://openidconnect.googleapis.com/v1/userinfo",
    headers={"Authorization": f"Bearer {access_token}"},
)

res_body = res.json()
email = res_body.get("email")
```