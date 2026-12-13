import type { InputHTMLAttributes, ReactNode } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement> & { name: string; label: string; error?: string; children?: ReactNode }

// Renders a select when options are passed as children.
function Field({ label, error, children, ...props }: Props) {
  const a11y = { id: props.name, name: props.name, 'aria-invalid': !!error, 'aria-describedby': error ? `${props.name}-error` : undefined }
  return (
    <div className="field">
      <label htmlFor={props.name}>{label}</label>
      {children ? <select {...a11y} defaultValue="">{children}</select> : <input {...props} {...a11y} />}
      {error && <p className="error" id={`${props.name}-error`}>{error}</p>}
    </div>
  )
}

export default Field
