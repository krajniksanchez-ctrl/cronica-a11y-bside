import { useEffect, useRef, useState } from 'react'
import { photo, asset } from '../data/articles.js'

const empty = { nombre: '', apellidos: '', email: '', telefono: '', motivo: '', mensaje: '', dni: '', fecha: '' }
const labels = { nombre: 'Nombre', email: 'Email', telefono: 'Teléfono', motivo: 'Motivo', mensaje: 'Mensaje', dni: 'Documento', accept: 'Aceptación', archivo: 'Archivo adjunto' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [accept, setAccept] = useState(false)
  const [contactPref, setContactPref] = useState('')
  const [file, setFile] = useState(null)
  const errorRef = useRef(null)
  const successRef = useRef(null)
  const formRef = useRef(null)
  const firstRef = useRef(null)

  useEffect(() => {
    if (Object.keys(errors).length) errorRef.current?.focus()
  }, [errors])
  useEffect(() => {
    if (sent) successRef.current?.focus()
  }, [sent])

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const errorProps = (k, hint) => ({
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': [hint, errors[k] ? `${k}-error` : null].filter(Boolean).join(' ') || undefined,
  })
  const errorText = (k) => errors[k] && <p id={`${k}-error`} className="field-error">{errors[k]}</p>

  const submit = (event) => {
    event.preventDefault()
    const next = {}
    if (!form.nombre.trim()) next.nombre = 'Introduce tu nombre.'
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = 'Escribe un email con formato nombre@dominio.'
    if (form.telefono && !/^\d{9}$/.test(form.telefono)) next.telefono = 'Escribe un teléfono de 9 cifras, sin espacios.'
    if (!form.motivo) next.motivo = 'Selecciona un motivo.'
    if (form.mensaje.trim().length < 50) next.mensaje = 'Escribe un mensaje de al menos 50 caracteres.'
    if (!/^\d{8}[A-Z]$/.test(form.dni)) next.dni = 'Escribe 8 cifras y una letra mayúscula, por ejemplo 12345678Z.'
    if (!accept) next.accept = 'Marca la casilla para aceptar el uso de los datos en esta demostración.'
    if (file && file.size > 5 * 1024 * 1024) next.archivo = 'Selecciona un archivo de 5 MB o menos, o retíralo.'
    setErrors(next)
    if (!Object.keys(next).length) setSent(true)
  }

  const reset = () => {
    setForm(empty)
    setErrors({})
    setAccept(false)
    setContactPref('')
    setFile(null)
    formRef.current?.reset()
    firstRef.current?.focus()
  }

  if (sent) {
    return (
      <div className="contact">
        <div ref={successRef} tabIndex={-1} className="contact-feedback">
          <h1>Prueba completada</h1>
          <p>El formulario se ha validado. No se ha enviado ningún mensaje ni archivo.</p>
          <p>Este proyecto es una demostración educativa.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="contact">
      <div className="contact-heading">Contacta con la redacción</div>
      <div className="contact-intro">
        Este formulario es una demostración: no envía mensajes ni archivos. Usa datos de prueba.
        Los campos indicados como obligatorios deben rellenarse. No hay límite de tiempo.
      </div>
      <div className="contact-grid">
        <form ref={formRef} className="contact-form" noValidate onSubmit={submit}>
          {Object.keys(errors).length > 0 && (
            <div ref={errorRef} tabIndex={-1} className="form-error-top" aria-labelledby="errores-titulo">
              <h2 id="errores-titulo">Revisa estos campos</h2>
              <ul>{Object.entries(errors).map(([key, message]) => (
                <li key={key}><a href={`#${key}`} onClick={(event) => {
                  event.preventDefault()
                  document.getElementById(key)?.focus()
                }}>{labels[key]}: {message}</a></li>
              ))}</ul>
            </div>
          )}
          <div className="row">
            <div className="field-group">
              <label className="lbl" htmlFor="nombre">Nombre (obligatorio)</label>
              <input ref={firstRef} id="nombre" name="nombre" className="field" required autoComplete="given-name" value={form.nombre} onChange={set('nombre')} {...errorProps('nombre')} />
              {errorText('nombre')}
            </div>
            <div className="field-group">
              <label className="lbl" htmlFor="apellidos">Apellidos (opcional)</label>
              <input id="apellidos" name="apellidos" className="field" autoComplete="family-name" value={form.apellidos} onChange={set('apellidos')} />
            </div>
          </div>
          <label className="lbl" htmlFor="email">Email (obligatorio)</label>
          <input id="email" name="email" type="email" className="field" required autoComplete="email" value={form.email} onChange={set('email')} {...errorProps('email')} />
          {errorText('email')}
          <label className="lbl" htmlFor="telefono">Teléfono (opcional)</label>
          <p id="telefono-ayuda" className="field-hint">9 cifras, sin espacios.</p>
          <input id="telefono" name="telefono" type="tel" className="field" autoComplete="tel-national" value={form.telefono} onChange={set('telefono')} {...errorProps('telefono', 'telefono-ayuda')} />
          {errorText('telefono')}
          <label className="lbl" htmlFor="dni">Documento (obligatorio)</label>
          <p id="dni-ayuda" className="field-hint">8 cifras y una letra mayúscula. Ejemplo: 12345678Z.</p>
          <input id="dni" name="dni" className="field" required value={form.dni} onChange={set('dni')} {...errorProps('dni', 'dni-ayuda')} />
          {errorText('dni')}
          <label className="lbl" htmlFor="motivo">Motivo (obligatorio)</label>
          <select id="motivo" name="motivo" className="field" required value={form.motivo} onChange={set('motivo')} {...errorProps('motivo')}>
            <option value="">Selecciona un motivo</option>
            {['Enviar una pista', 'Solicitar una corrección', 'Suscripciones', 'Publicidad', 'Otro'].map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
          {errorText('motivo')}
          <fieldset className="contact-preferences">
            <legend className="lbl">¿Cómo prefieres que te contactemos? (opcional)</legend>
            <div className="radios">{['Email', 'Teléfono', 'No contactar'].map((o) => (
              <label key={o} className="radio-wrap">
                <input type="radio" name="pref" value={o} checked={contactPref === o} onChange={() => setContactPref(o)} />{o}
              </label>
            ))}</div>
          </fieldset>
          <label className="lbl" htmlFor="fecha">Fecha del suceso (opcional)</label>
          <input id="fecha" name="fecha" type="date" className="field" value={form.fecha} onChange={set('fecha')} />
          <label className="lbl" htmlFor="mensaje">Mensaje (obligatorio)</label>
          <p id="mensaje-ayuda" className="field-hint">Escribe al menos 50 caracteres.</p>
          <textarea id="mensaje" name="mensaje" className="field area" required minLength={50} value={form.mensaje} onChange={set('mensaje')} {...errorProps('mensaje', 'mensaje-ayuda')} />
          {errorText('mensaje')}
          <label className="lbl" htmlFor="archivo">Archivo adjunto (opcional)</label>
          <p id="archivo-ayuda" className="field-hint">Máximo 5 MB. El archivo no se sube ni se envía en esta demostración.</p>
          <input id="archivo" name="archivo" type="file" onChange={(event) => setFile(event.target.files[0] || null)} {...errorProps('archivo', 'archivo-ayuda')} />
          {file && <button type="button" className="remove-file" onClick={() => {
            setFile(null)
            document.getElementById('archivo').value = ''
            document.getElementById('archivo').focus()
          }}>Retirar archivo</button>}
          {errorText('archivo')}
          <label className="check-row" htmlFor="accept">
            <input id="accept" name="accept" type="checkbox" required checked={accept} onChange={(event) => setAccept(event.target.checked)} {...errorProps('accept')} />
            Acepto usar datos de prueba en esta demostración (obligatorio).
          </label>
          {errorText('accept')}
          <div className="form-actions">
            <button type="submit" className="btn-submit">Enviar prueba</button>
            <button type="button" className="btn-reset" onClick={reset}>Borrar</button>
          </div>
        </form>
        <div className="contact-aside">
          <img src={photo('redaccion', 400, 260)} />
          <div className="aside-title">Nuestra redacción</div>
          <div className="aside-text">Calle Ficticia, 123 · 46001 Valencia</div>
          <div className="aside-text">Lunes a viernes, de 9 a 18 h</div>
          <img src={asset('mapa-redaccion')} className="aside-map" />
          <div className="aside-text">Para encontrarnos, busca el edificio con la puerta azul a la derecha del mapa.</div>
        </div>
      </div>
    </div>
  )
}
