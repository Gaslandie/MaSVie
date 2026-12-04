import { useId, useState } from 'react'

export function FaqQuestion({ question, reponse }: {question: string, reponse: string}) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return <div className="faq-question">
    <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>{question}</button>
    <div className="faq-reponse" id={id} aria-hidden={!open}>
      <div><p>{reponse}</p></div>
    </div>
  </div>
}
