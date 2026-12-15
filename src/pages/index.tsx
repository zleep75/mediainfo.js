import { translate } from '@docusaurus/Translate'
import type { ReactElement } from 'react'

import Head from '@docusaurus/Head'
import MediaInfoDemo from '@site/src/components/MediaInfoDemo'

export default function Home(): ReactElement {
  return (
    <>
      <Head>
        <title>
          {translate({ id: 'demo.pageTitle', message: 'Media File Technical Parameter Analysis' })}
        </title>
        <meta
          name="description"
          content={translate({
            id: 'demo.pageDescription',
            message: 'Extract media file metadata in the browser using WebAssembly.',
          })}
        />
      </Head>
      <main>
        <MediaInfoDemo />
      </main>
    </>
  )
}
