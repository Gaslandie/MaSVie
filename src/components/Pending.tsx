import '../styles/pending.css'

export function Pending({ subject }: {subject: string}) {
  return <p className="ap-pending">
    <strong>{subject}</strong>
    <span>informations à fournir par la cliente</span>
  </p>
}
