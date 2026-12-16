import { useEffect, useRef } from "react";
import { useRouter } from "next/router";
import Head from "next/head";

export default function HomePage() {
  const viewer = useRef(null);
  const router = useRouter();
  const { isReady } = router;
  const { pdf } = router.query;

  useEffect(() => {
    // router.query is empty until the router is ready on statically exported pages
    if (!isReady || !pdf) return;
    import("@pdftron/webviewer").then(() => {
      WebViewer(
        {
          path: "/lib",
          initialDoc: `/pdf/${pdf}.pdf`,
        },
        viewer.current
      ).then((instance) => {
        const { docViewer } = instance;
        // you can now call WebViewer APIs here...
      });
    });
  }, [isReady, pdf]);

  return (
    <div className="flex grow">
      <Head>
        <title>{router.query.pdf} - Jeffery&apos;s Slides</title>
        <meta
          property="og:title"
          content={`${router.query.pdf} - Jeffery's Slides`}
        />
      </Head>
      <div className="webviewer grow" ref={viewer}></div>
    </div>
  );
}
