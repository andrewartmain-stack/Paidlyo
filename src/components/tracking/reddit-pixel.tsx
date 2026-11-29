/**
 * Reddit pixel base code, rendered into the page HTML (Reddit's checker looks for it there) on
 * public layouts only: marketing pages, onboarding and subscribe. Never in the app, client
 * invoice links or auth links. Renders nothing until NEXT_PUBLIC_REDDIT_PIXEL_ID is set.
 * Later client-side page changes and the SignUp / Lead events are sent by SiteTracking.
 */
export function RedditPixel() {
  const id = process.env.NEXT_PUBLIC_REDDIT_PIXEL_ID;
  if (!id) return null;
  const pixel = JSON.stringify(id);
  // Reddit's official snippet; the guard makes a second copy on the page harmless.
  const code = `!function(w,d){if(!w.rdt){var p=w.rdt=function(){p.sendEvent?p.sendEvent.apply(p,arguments):p.callQueue.push(arguments)};p.callQueue=[];var t=d.createElement("script");t.src="https://www.redditstatic.com/ads/pixel.js?pixel_id="+encodeURIComponent(${pixel}),t.async=!0;var s=d.getElementsByTagName("script")[0];s.parentNode.insertBefore(t,s);p("init",${pixel});p("track","PageVisit")}}(window,document);`;
  return <script id="reddit-pixel" dangerouslySetInnerHTML={{ __html: code }} />;
}
