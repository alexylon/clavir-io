import styles from "./Footer.module.css";
import { EuFlag, GitHub } from "./Icons";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.card}>
          <div className={styles.top}>
            <div className={styles.identity}>
              <div className={styles.brand}>
                <img
                  className={styles.brandMark}
                  src="/images/png/icon_gunmetal_scanlines_512.png"
                  alt=""
                  width="38"
                  height="38"
                  loading="lazy"
                />
                <span className={`brand-mono ${styles.brandText}`}>clavirio</span>
              </div>
              <p className={styles.tagline}>
                From Latin <em>clavis</em> (key). Touch typing in the terminal.
              </p>
            </div>

            <nav className={styles.links} aria-label="Project links">
              <a
                href="https://github.com/alexylon/clavirio"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHub width={15} height={15} />
                GitHub
              </a>
              <a
                href="https://crates.io/crates/clavirio"
                target="_blank"
                rel="noopener noreferrer"
              >
                crates.io
              </a>
              <a
                href="https://docs.rs/clavirio"
                target="_blank"
                rel="noopener noreferrer"
              >
                docs.rs
              </a>
            </nav>
          </div>

          <div className={styles.bottom}>
            <p className={styles.legal}>
              © {__BUILD_YEAR__}{" "}
              <a
                href="https://alexo.io"
                target="_blank"
                rel="noopener noreferrer"
              >
                Alexander Alexandrov
              </a>{" "}
              · Apache License 2.0
            </p>
            <p className={styles.madeIn}>
              <EuFlag height={22} />
              Made in EU
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
