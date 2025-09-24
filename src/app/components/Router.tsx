import Link from 'next/link'
import React from 'react'
import styles from '../button.module.css'


export default function Router() {
    return (
        <div>
            <ul>
                <li>
                    <button className={styles.button}><Link href={"/about"}>about</Link>
                    </button>
                    </li>
            </ul>
        </div>
    )
}
