import styles from './ServiceUnavailable.module.css'

const ServiceUnavailable = () => {
  const handleRefresh = () => window.location.reload()

  return (
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="service-unavailable-title">
        <div className={styles.icon} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 3 2.8 19h18.4L12 3Z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 9v4.5M12 17.2v.1" strokeLinecap="round" />
          </svg>
        </div>
        <p className={styles.eyebrow}>Temporarily offline</p>
        <h1 id="service-unavailable-title" className={styles.title}>
          Service unavailable
        </h1>
        <p className={styles.message}>
          We&apos;re sorry for the interruption. Our team is working to get the service back up as quickly as possible.
          Please try again in a little while.
        </p>
        <p className={styles.status}>
          <span className={styles.statusDot} aria-hidden="true" />
          Restoration in progress
        </p>
        <button type="button" className={styles.refreshButton} onClick={handleRefresh}>
          Try again
        </button>
        <p className={styles.footer}>Thank you for your patience.</p>
      </section>
    </main>
  )
}

export default ServiceUnavailable
