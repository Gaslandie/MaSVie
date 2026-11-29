interface PreviewChooserProps {
  title: string
  options: readonly string[]
  selected: number
  anchor?: string
}

export function previewNumber(params: URLSearchParams, options: readonly string[]) {
  const value = params.get('v')
  const index = options.findIndex((_, i) => value === String(i + 1))
  return index < 0 ? 1 : index + 1
}

export function PreviewChooser({ title, options, selected, anchor = '' }: PreviewChooserProps) {
  return <div className="chooser">
    <strong>{title}</strong>
    <nav aria-label="Choisir la maquette">
      {options.map((name, i) => <a key={name} href={'?v=' + (i + 1) + anchor}
        aria-current={i + 1 === selected ? 'page' : undefined}>{i + 1} · {name}</a>)}
    </nav>
  </div>
}
