import { faHandRock } from '@fortawesome/free-regular-svg-icons'
import { faCog } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import clsx from 'clsx'
import { type DropzoneOptions, useDropzone } from 'react-dropzone'

import Translate from '@docusaurus/Translate'

import styles from './styles.module.css'

function DropZone({ isAnalyzing, onDrop }: DropZoneProps) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    disabled: isAnalyzing,
    multiple: false,
    onDrop,
  })
  return (
    <div
      className={clsx(styles.dropzone, 'margin-vert--lg text--center', { dragover: isDragActive })}
      {...getRootProps()}
    >
      <div>
        {isAnalyzing ? (
          <>
            <FontAwesomeIcon icon={faCog} size="lg" spin />{' '}
            <Translate id="demo.dropzone.analyzing" description="Status shown while a media file is analyzed">
              Analyzing file…
            </Translate>
          </>
        ) : (
          <>
            <FontAwesomeIcon icon={faHandRock} size="lg" />{' '}
            <Translate id="demo.dropzone.prompt" description="Instruction to drop a media file for analysis">
              Drop a media file here!
            </Translate>
            <br />
            <span className={styles.dropZoneSmall}>
              (
              <Translate id="demo.dropzone.orClick" description="Alternative instruction to choose a file">
                or click
              </Translate>
              )
            </span>
            <input type="file" {...getInputProps()} />
          </>
        )}
      </div>
    </div>
  )
}

interface DropZoneProps {
  isAnalyzing: boolean
  onDrop: DropzoneOptions['onDrop']
}

export default DropZone
