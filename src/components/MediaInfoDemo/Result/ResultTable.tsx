import { faBars, faFile, faFont, faVideo, faVolumeHigh } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useState } from 'react'
import type { Track } from 'mediainfo.js'

import { translate } from '@docusaurus/Translate'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import { isObject } from '@site/src/utils'

import styles from './styles.module.css'
import getFieldLabel from './fieldLabels'
import type { Result } from './Result'

const typeIconMap = {
  Audio: faVolumeHigh,
  Menu: faBars,
  Text: faFont,
  Video: faVideo,
  default: faFile,
} as const

const getTrackTypeLabel = (type: string) => {
  const labels: Record<string, string> = {
    Audio: translate({ id: 'demo.trackType.audio', message: 'Audio' }),
    General: translate({ id: 'demo.trackType.general', message: 'General' }),
    Image: translate({ id: 'demo.trackType.image', message: 'Image' }),
    Menu: translate({ id: 'demo.trackType.menu', message: 'Menu' }),
    Other: translate({ id: 'demo.trackType.other', message: 'Other' }),
    Text: translate({ id: 'demo.trackType.text', message: 'Text' }),
    Video: translate({ id: 'demo.trackType.video', message: 'Video' }),
  }

  return labels[type] ?? type
}

function isTypeIcon(key: string): key is keyof typeof typeIconMap {
  return Object.keys(typeIconMap).includes(key)
}

function isValue(thing: unknown): thing is string | number {
  return ['string', 'number'].includes(typeof thing)
}

const getIcon = (type: string) => (isTypeIcon(type) ? typeIconMap[type] : typeIconMap.default)

function PropertyRow({ locale, name, value }: PropertyRowProps) {
  if (isValue(value)) {
    return (
      <tr>
        <td className="text--truncate">{getFieldLabel(name, locale)}</td>
        <td>{value}</td>
      </tr>
    )
  }

  // Extra
  if (isObject(value)) {
    return Object.entries(value).map(([extraName, extraValue], idx) =>
      isValue(extraValue) ? (
        <tr key={`extra-${idx}`}>
          <td className="text--truncate">{getFieldLabel(extraName, locale)}</td>
          <td>{extraValue}</td>
        </tr>
      ) : null
    )
  }

  return null
}

interface PropertyRowProps {
  locale: string
  name: string
  value: Track[keyof Track]
}

function Track({ index, locale, track }: TrackProps) {
  const { '@type': type, ...properties } = track
  const [collapsed, setCollapsed] = useState(index > 0)

  const onClick = () => {
    setCollapsed((prevCollapsed) => !prevCollapsed)
  }

  const headerRow = (
    <tr>
      <th colSpan={2}>
        <button
          className={styles.trackCollapseButton}
          onClick={onClick}
          aria-label={
            collapsed
              ? translate({ id: 'demo.track.expand', message: 'Expand' })
              : translate({ id: 'demo.track.collapse', message: 'Collapse' })
          }
        >
          <h3 className="margin-bottom--none">
            <span>
              <FontAwesomeIcon className="margin-right--xs" icon={getIcon(type)} widthAuto />{' '}
              {getTrackTypeLabel(type)}
            </span>
            <span>{`#${index + 1}`}</span>
          </h3>
        </button>
      </th>
    </tr>
  )

  const propertyRows = collapsed
    ? null
    : Object.entries(properties).map(([name, value]) => (
        <PropertyRow locale={locale} name={name} value={value} key={name} />
      ))

  return (
    <table className={styles.resultTable} data-collapsed={collapsed ? 'true' : 'false'}>
      <colgroup>
        <col className={styles.colLabel} />
        <col className={styles.colValue} />
      </colgroup>
      <thead>{headerRow}</thead>
      <tbody>{propertyRows}</tbody>
    </table>
  )
}

interface TrackProps {
  index: number
  locale: string
  track: Track
}

function ResultTable({ result }: ResultTableProps) {
  const { i18n } = useDocusaurusContext()
  const tracks = result.media?.track ?? []

  return tracks.map((track, idx) => (
    <Track
      index={idx}
      locale={i18n.currentLocale}
      track={track}
      key={track.UniqueID ?? track.ID ?? `${track['@type']}${idx}`}
    />
  ))
}

interface ResultTableProps {
  result: Result
}

export default ResultTable
