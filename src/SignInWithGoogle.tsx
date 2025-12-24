import { useEffect, type JSX, type ReactNode } from "react";

/** The props required to trigger the flow for OAuth 2.0 */
export type Props = {
  /** The ID assigned to a web application client within a Google Cloud Project. */
  clientId: string;
  /**
   * A space-separated list of resources that the application needs consent for.
   * In typical auth scenarios, they usually refer to user email and profile information.
   *
   * @default "openid email profile"
   */
  scope?: string;
  /**
   * A valid route in the React app where the Google API will redirect to at the end of the
   * authorization flow. It must be one of the authorized redirect URIs configured in the
   * Cloud Console.
   */
  redirectUri: string;
  /** The function to be invoked with the access token after a successful authorization. */
  callbackFn: (accessToken: string) => any;
  /** Any CSS classes to style the button. */
  className: string;
  /**
   * The content to be rendered within the button, e.g. a custom label like "Continue with Google"
   * beside a logo.
   */
  children: ReactNode;
};

/**
 * A React component to implement user sign in using Google OAuth 2.0 with built-in CSRF
 * protection.
 */
export default function SignInWithGoogle(props: Props): JSX.Element {
  const {
    scope = "openid email profile",
    clientId,
    redirectUri,
    callbackFn,
    className,
    children,
  } = props;

  function initOAuthFlow() {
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
    <button type="button" onClick={initOAuthFlow} className={className}>
      {children}
    </button>
  );
}
