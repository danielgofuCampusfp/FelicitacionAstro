import { useState } from "react";

const colores = ["rojo", "dorado", "azul", "azul", "rojo", "dorado", "dorado", "azul", "rojo", "azul"];

export default function ArbolLuces({ mensaje }) {
	const [luces, setLuces] = useState([false, false, false, false, false, false, false, false, false, false]);

	function cambiarLuz(indice) {
		const copia = [...luces];
		copia[indice] = !copia[indice];
		setLuces(copia);
	}

	function encenderTodas() {
		setLuces(luces.map(() => true));
	}

	function apagarTodas() {
		setLuces(luces.map(() => false));
	}

	let encendidas = 0;
	for (let i = 0; i < luces.length; i++) {
		if (luces[i]) {
			encendidas++;
		}
	}

	let claseEstrella = "estrella";
	let claseArbol = "arbol";
	let claseTexto = "estado";
	let texto = `Luces encendidas: ${encendidas} de ${luces.length}`;

	if (encendidas === luces.length) {
		claseEstrella = "estrella estrella-encendida";
		claseArbol = "arbol arbol-completo";
		claseTexto = "estado mensaje-final";
		texto = mensaje;
	}

	function pintarBola(indice) {
		let clase = "bola " + colores[indice];
		if (luces[indice]) {
			clase = "bola " + colores[indice] + "-encendida";
		}

		return (
			<button className={clase} onClick={() => cambiarLuz(indice)}>
				{indice + 1}
			</button>
		);
	}

	return (
		<div className="arbol-luces">
			<p className={claseEstrella}>★</p>

			<div className={claseArbol}>
				<div className="fila fila-1">{pintarBola(0)}</div>
				<div className="fila fila-2">
					{pintarBola(1)}
					{pintarBola(2)}
				</div>
				<div className="fila fila-3">
					{pintarBola(3)}
					{pintarBola(4)}
					{pintarBola(5)}
				</div>
				<div className="fila fila-4">
					{pintarBola(6)}
					{pintarBola(7)}
					{pintarBola(8)}
					{pintarBola(9)}
				</div>
			</div>
			<div className="tronco"></div>

			<div className="suelo">
				<span className="regalo">🎁</span>
				<div className="maceta"></div>
				<span className="regalo">🎁</span>
			</div>
			<div className="nieve"></div>

			<p className={claseTexto}>{texto}</p>

			<div className="botones">
				<button className="boton" onClick={() => encenderTodas()}>
					Encender todas
				</button>
				<button className="boton" onClick={() => apagarTodas()}>
					Apagar todas
				</button>
			</div>
		</div>
	);
}
