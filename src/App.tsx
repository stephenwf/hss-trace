import { use } from 'react'
import { TracePage } from './TracePage';

const json = fetch('/trace.json').then(r => r.json());

function App() {
  const traceJson = use(json);

  return (

      <TracePage  trace={traceJson} />

  )
}

export default App
