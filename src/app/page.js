"use client"

import { useState, useEffect } from "react";
import styles from "./Home.module.css";

export default function Home() {
    const [alumno, setAlumno] = useState("");
    const [mostrarAyuda, setMostrarAyuda] = useState(false);

    useEffect(() => {
        document.title = "Pio Promedios - Inicio";
    }, []);

    useEffect(() => {
        console.log("El alumno cambió:", alumno);
    }, [alumno]);

    const manejarCambio = (event) => {
        setAlumno(event.target.value);
    };

    return (
        <div className={styles.pagina}>
            <div className={styles.columna}>
                <h1>Pio Promedios</h1>
                <input
                    type="text"
                    className={styles.input}
                    placeholder="Ingresá tu nombre"
                    value={alumno}
                    onChange={manejarCambio}
                />
                <div className={styles.bienvenida}>
                    {alumno === "" ? (
                        <p className={styles.mensaje}>
                            Por favor, ingresá tu nombre para continuar.
                        </p>
                    ) : (
                        <>
                            <h2>¡Hola, {alumno}!</h2>
                            <p className={styles.mensaje}>
                                Ingresá a la calculadora de promedios en: http://localhost:3000/notas
                            </p>
                        </>
                    )}
                </div>
                <button
                    className={styles.boton}
                    onClick={() => setMostrarAyuda(!mostrarAyuda)}
                >
                    {mostrarAyuda ? "Ocultar ayuda" : "Mostrar ayuda"}
                </button>
                {mostrarAyuda && (
                    <ol className={styles.ayuda}>
                        <li>Ingresá tu nombre en el campo de texto.</li>
                        <li>Accedé a la calculadora de promedios mediante el enlace mostrado.</li>
                        <li>En la página de notas, ingresá notas entre 0 y 10.</li>
                        <li>Cada nota se agrega a la lista y el promedio se calcula automáticamente.</li>
                        <li>Podés eliminar cualquier nota con su botón correspondiente.</li>
                    </ol>
                )}
            </div>
        </div>
    );
}
