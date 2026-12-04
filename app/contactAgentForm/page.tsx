import { CalendarDaysIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import ContactAgentForm from "./AgentForm";
import styles from "./appointment.module.css";

export default function AppointmentPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Book an appointment</span>
        </nav>
        <section className={styles.panel} aria-labelledby="appointment-title">
          <header className={styles.header}>
            <CalendarDaysIcon aria-hidden="true" />
            <div>
              <h1 id="appointment-title">Book an appointment</h1>
              <p>Tell us what you need and our team will get in touch to arrange a time.</p>
            </div>
          </header>
          <div className={styles.body}>
            <ContactAgentForm appointment />
          </div>
        </section>
      </div>
    </div>
  );
}
