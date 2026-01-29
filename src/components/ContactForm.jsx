/**
 * ContactForm: Name, Email, Message with client-side validation and success message.
 * Handles form state, required + email format validation, and success UI; no backend.
 * Prevents page reload on submit via e.preventDefault().
 */
import { useState } from 'react'
import styles from './ContactForm.module.css'

// Simple email format check; used alongside required checks for user-friendly messages.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateForm({ name, email, message }) {
  const errors = {}
  if (!name.trim()) {
    errors.name = 'Name is required.'
  }
  if (!email.trim()) {
    errors.email = 'Email is required.'
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!message.trim()) {
    errors.message = 'Message is required.'
  }
  return errors
}

function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault() // Prevent page reload on submit
    const nextErrors = validateForm({ name, email, message })
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      return
    }
    setSubmitted(true)
  }

  const handleBlur = (field) => {
    const nextErrors = validateForm({ name, email, message })
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }))
  }

  if (submitted) {
    return (
      <div className={styles.success} role="status" aria-live="polite">
        <p className={styles.successText}>Thank you! We&apos;ll be in touch soon.</p>
      </div>
    )
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-heading"
    >
      <div className={styles.field}>
        <label htmlFor="contact-name" className={styles.label}>
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={() => handleBlur('name')}
          className={errors.name ? styles.inputError : styles.input}
          aria-required="true"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          required
        />
        {errors.name && (
          <span id="contact-name-error" className={styles.error} role="alert">
            {errors.name}
          </span>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-email" className={styles.label}>
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => handleBlur('email')}
          className={errors.email ? styles.inputError : styles.input}
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
          required
        />
        {errors.email && (
          <span id="contact-email-error" className={styles.error} role="alert">
            {errors.email}
          </span>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-message" className={styles.label}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onBlur={() => handleBlur('message')}
          className={errors.message ? styles.textareaError : styles.textarea}
          rows={5}
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          required
        />
        {errors.message && (
          <span id="contact-message-error" className={styles.error} role="alert">
            {errors.message}
          </span>
        )}
      </div>

      <button type="submit" className={styles.submit}>
        Send Message
      </button>
    </form>
  )
}

export default ContactForm
