import Link from "next/link";
import { Icon } from "@/app/_components/Icon";
import { PortfolioFooter } from "@/app/_components/PortfolioFrame";
import styles from "./project.module.css";

export default function Loading() {
  return (
    <>
      <main className={styles.page} data-project-pending aria-busy="true" />
      <PortfolioFooter>
        <Link className={styles.back} href="/#projects" aria-label="All projects">
          <Icon name="arrow" size={20} />
          <span className="desktop-only">All projects</span>
        </Link>
      </PortfolioFooter>
    </>
  );
}
