import { faTrash } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import clsx from 'clsx'

import Translate, { translate } from '@docusaurus/Translate'
import Details from '@theme/Details'

import ResultTable from './ResultTable'
import styles from './styles.module.css'
import type { Result } from './Result'

function ResultSection({ id, index, result, onRemove }: ResultSectionProps) {
  const summary = (
    <summary className={styles.summary}>
      <span className={clsx(styles.filename, 'text--truncate')}>{result.name}</span>
      <button
        className="button button--danger button--sm"
        onClick={(event) => {
          event.stopPropagation()
          onRemove(id)
        }}
        title={translate({
          id: 'demo.results.removeTitle',
          message: 'Remove from list',
          description: 'Tooltip for removing an analysis result',
        })}
      >
        <FontAwesomeIcon icon={faTrash} size="lg" />{' '}
        <Translate id="demo.results.remove" description="Button label for removing an analysis result">
          Remove
        </Translate>
      </button>
    </summary>
  )

  return (
    <section className="margin-bottom--md">
      <Details summary={summary} open={index === 0}>
        {result.error ?? <ResultTable result={result} />}
      </Details>
    </section>
  )
}

interface ResultSectionProps {
  id: string
  index: number
  result: Result
  onRemove: (id: string) => void
}

export default ResultSection
