"use client"

import { useState } from "react";
import styles from "./NotaInput.module.css";

export default function NotaInput({ onAgregar }) {
    const [nota, setNota] = useState("");

    const notaValida = nota !== "" && Number(nota) >= 0 && Number(nota) <= 10;

    const manejarCambio = (event) => {
        setNota(event.target.value);
    };

    const manejarClick = () => {
        onAgregar(Number(nota));
        setNota("");
    };

    return (
        <div className={styles.contenedorInput}>
            <input
                type="text"
                className={styles.input}
                onChange={manejarCambio}
                placeholder="Ingresá una nota (0-10)"
                value={nota}
            />
            {!notaValida && (
                <p className={styles.error}>Ingresá una nota entre 0 y 10.</p>
            )}
            <button
                className={styles.boton}
                onClick={manejarClick}
                disabled={!notaValida}
            >
                Agregar nota
            </button>
        </div>
    );
}
