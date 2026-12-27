import { TriageSection } from "./legacy/TriageSection"

export default function App() {
  return (
    <main className="clinical-app" aria-label="Triage clinical decision support">
      <div className="clinical-demo-notice">Simulation · Fictional patient data and scripted outputs · Not for medical use</div>
      <TriageSection compact />
    </main>
  )
}
