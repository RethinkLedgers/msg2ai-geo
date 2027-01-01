// next.config.ts redirects "/" before this page is reached. It exists because
// the app needs a page, and as a fallback if the redirect is ever removed.
export default function Home() {
  return (
    <p>
      This site has moved to <a href="https://www.msg2.ai">www.msg2.ai</a>.
    </p>
  );
}
