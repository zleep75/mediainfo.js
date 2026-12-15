import { useCallback } from 'react'
import type { DropzoneOptions } from 'react-dropzone'

import Translate from '@docusaurus/Translate'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import { isError } from '@site/src/utils'
import Admonition from '@theme/Admonition'

import DropZone from './DropZone'
import ResultSection from './Result/ResultSection'
import useMediaInfo from './useMediaInfo'
import usePersist from './usePersist'
import styles from './styles.module.css'

const getRandomId = () => Math.random().toString(36).slice(2, 11)

function MediaInfoDemo() {
  const { i18n, siteConfig } = useDocusaurusContext()
  const { analyzeFile, isAnalyzing } = useMediaInfo()
  const [results, setResults] = usePersist('results')
  const localeHref =
    i18n.currentLocale === 'zh-CN' ? siteConfig.baseUrl : `${siteConfig.baseUrl}zh-CN/`

  const onDrop: DropzoneOptions['onDrop'] = useCallback(
    (files: File[]) => {
      if (files.length > 0) {
        analyzeFile(files[0])
          .then((result) => {
            setResults((prevResults) => ({
              [getRandomId()]: {
                ...result,
                name: files[0].name,
                collapsed: false,
              },
              ...prevResults,
            }))
          })
          .catch((error: unknown) => {
            if (isError(error)) {
              setResults((prevResults) => ({
                [getRandomId()]: { collapsed: false, error: error.message },
                ...prevResults,
              }))
            }
          })
      }
    },
    [analyzeFile, setResults]
  )

  const onRemove = useCallback(
    (resultId: string) => {
      setResults((prevResults) => {
        if (prevResults) {
          const { [resultId]: _, ...rest } = prevResults
          return rest
        }
      })
    },
    [setResults]
  )

  const resultsContainer = Object.entries(results).map(([resultId, result], index) => (
    <ResultSection id={resultId} index={index} key={resultId} onRemove={onRemove} result={result} />
  ))

  return (
    <section>
      <div className="container margin-vert--lg">
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>
              <Translate id="demo.heading" description="The main heading of the media analysis app">
                Media File Technical Parameter Analysis
              </Translate>
            </h1>
            <p className={styles.subtitle}>
              <Translate
                id="demo.subtitle"
                description="Short explanation of what the media analysis app does"
              >
                Extract media file metadata in the browser using WebAssembly.
              </Translate>
            </p>
          </div>
          <a className={styles.localeLink} href={localeHref}>
            {i18n.currentLocale === 'zh-CN' ? (
              <Translate id="demo.language.english" description="Link to switch the page to English">
                English
              </Translate>
            ) : (
              <Translate
                id="demo.language.chinese"
                description="Link to switch the page to Simplified Chinese"
              >
                简体中文
              </Translate>
            )}
          </a>
        </header>
        <Admonition type="note">
          <Translate
            id="demo.privacyNotice"
            description="Privacy notice explaining that file analysis stays in the browser"
          >
            No data leaves your computer. All analysis is performed within the browser.
          </Translate>
        </Admonition>
        <DropZone isAnalyzing={isAnalyzing} onDrop={onDrop} />
        {Object.keys(results).length > 0 ? (
          <>
            <h2>
              <Translate id="demo.resultsHeading" description="Heading for analyzed media results">
                Results
              </Translate>
            </h2>
            {resultsContainer}
          </>
        ) : null}
      </div>
    </section>
  )
}

export default MediaInfoDemo
