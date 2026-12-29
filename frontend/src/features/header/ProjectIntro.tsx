import styles from './ProjectIntro.module.css'

/* Plain-language summary for first-time visitors, above the simulator. */
export function ProjectIntro() {
  return (
    <section className={styles.intro} aria-label="About this project">
      <p>
        SyncHouse is a real-time distribution center simulator where Java threads compete for shared resources. It
        compares three scheduling policies, detects deadlocks with a matrix algorithm, resolves them by rollback or
        prevents them through global resource ordering, and connects reception and inventory with a bounded buffer. Every change is
        streamed live to the browser over WebSockets.
      </p>
      <p className={styles.hint}>
        New here? Press <strong>Start generator</strong> to send in orders, or <strong>Provoke a deadlock</strong> to
        watch two orders block each other.
      </p>
    </section>
  )
}
