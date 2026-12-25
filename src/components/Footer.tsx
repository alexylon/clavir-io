import styles from "./Footer.module.css";
import { Book, Cube, EuFlag, Gear, GitHub } from "./Icons";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <img
              className={styles.brandMark}
              src="/images/png/icon_gunmetal_scanlines_512.png"
              alt=""
              width="60"
              height="60"
              loading="lazy"
            />
            <div className={styles.identity}>
              <span className={`brand-mono ${styles.brandText}`}>clavirio</span>
              <p className={styles.tagline}>
                From Latin <em>clavis</em> (key). Touch typing in the terminal.
              </p>
            </div>
          </div>

          <nav className={styles.links} aria-label="Project links">
            <a
              href="https://github.com/alexylon/clavirio"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHub width={20} height={20} />
              GitHub
            </a>
            <a
              href="https://crates.io/crates/clavirio"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Cube width={20} height={20} />
              crates.io
            </a>
            <a
              href="https://docs.rs/clavirio"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Book width={20} height={20} />
              docs.rs
            </a>
          </nav>
        </div>

        <div className={styles.bottom}>
          <p className={styles.family}>
            <Gear width={22} height={22} />
            <span>
              One of the{" "}
              <a
                href="https://gearlets.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Gearlets
              </a>{" "}
              apps
            </span>
          </p>
          <p className={styles.legal}>
            © {__BUILD_YEAR__}{" "}
            <a
              href="https://alexo.io/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Alexander Alexandrov
            </a>{" "}
            · Apache License 2.0
            <br />
            This site uses cookie-free{" "}
            <a
              href="https://www.cloudflare.com/web-analytics/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cloudflare Web Analytics
            </a>
          </p>
          <p className={styles.madeIn}>
            <EuFlag height={22} />
            Made in EU
          </p>
        </div>
      </div>
    </footer>
  );
}
