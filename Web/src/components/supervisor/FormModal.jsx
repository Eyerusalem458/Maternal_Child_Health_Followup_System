import { useState } from 'react'
import Modal from '../common/Modal'

// fields: [{ name, label, type?, options?: [value | [value, label]], optional? }]
export default function FormModal({ title, fields, initial, extra, onSave, onClose }) {
  const [values, setValues] = useState(initial)
  const set = (name, value) => setValues({ ...values, [name]: value })
  return (
    <Modal open title={title} onClose={onClose}>
      <form className="form-stack" onSubmit={(e) => { e.preventDefault(); onSave(values) }}>
        {fields.map((f) => (
          <label key={f.name}>
            {f.label}
            {f.options ? (
              <select required value={values[f.name] || ''} onChange={(e) => set(f.name, e.target.value)}>
                <option value="">Choose…</option>
                {f.options.map((o) => {
                  const [v, l] = Array.isArray(o) ? o : [o, o]
                  return <option key={v} value={v}>{l}</option>
                })}
              </select>
            ) : (
              <input type={f.type || 'text'} required={!f.optional} value={values[f.name] || ''} onChange={(e) => set(f.name, e.target.value)} />
            )}
          </label>
        ))}
        {extra}
        <button className="btn btn-primary" type="submit">Save</button>
      </form>
    </Modal>
  )
}
