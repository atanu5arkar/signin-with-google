/**
 * This is a React component to implement user sign in using Google's OAuth2.0 flow.
 * @module
 */

import { useEffect, type JSX } from "react";

type Props = {
  clientId: string;
  scope: string;
  redirectUri: string;
  callbackFn: (accessToken: string) => any;
};

/**
 * @param {Props} props
 */
export default function SignInWithGoogle({
  clientId,
  scope,
  redirectUri,
  callbackFn,
}: Props): JSX.Element {
  function initOAuthFlow() {
    // Prevent CSRF attacks
    const reqState = crypto.randomUUID();
    localStorage.setItem("g_oauth_state", reqState);

    const queryParams = new URLSearchParams({
      client_id: clientId,
      scope,
      redirect_uri: redirectUri,
      response_type: "token",
      state: reqState,
    });
    location.href = `https://accounts.google.com/o/oauth2/v2/auth?${queryParams}`;
  }

  useEffect(() => {
    const fragment = location.hash;
    if (!fragment) return;

    const params = new URLSearchParams(fragment.slice(1));

    const state = params.get("state");
    if (!state) return;

    const reqState = localStorage.getItem("g_oauth_state");
    if (reqState != state) return;

    const accessToken = params.get("access_token");
    if (!accessToken) return;

    history.replaceState(null, "", location.pathname);
    callbackFn(accessToken);
  }, []);

  return (
    <button type="button" onClick={initOAuthFlow}>
      Sign In with Google
    </button>
  );
}
