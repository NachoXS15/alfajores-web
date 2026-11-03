import { CLARITY_ID } from '@/lib/site';

/** Script de seguimiento de Microsoft Clarity. Va dentro del <head> de cada layout. */
export default function Clarity() {
  if (!CLARITY_ID) return null;
  return (
    <script
      type="text/javascript"
      dangerouslySetInnerHTML={{
        __html: `(function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", ${JSON.stringify(CLARITY_ID)});`,
      }}
    />
  );
}
