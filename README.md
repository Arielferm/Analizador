# 💻 Analizador Léxico y Sintáctico con ANTLR4 y JavaScript

![Build](https://img.shields.io/badge/build-passing-brightgreen)
![tests](https://img.shields.io/badge/tests-100%25-success)
![language](https://img.shields.io/badge/language-JavaScript-yellow)
![ANTLR4](https://img.shields.io/badge/ANTLR4-grammar-orange)

Proyecto académico desarrollado con **ANTLR4**, **JavaScript** y **Node.js** para construir un analizador capaz de leer, validar e interpretar un lenguaje de programación definido mediante una gramática EBNF.

El sistema procesa archivos con estructuras de metadatos, detectando errores y mostrando cómo un compilador o intérprete analiza un lenguaje paso a paso.

---

## 🚀 ¿Por qué es importante?

Comprender cómo funciona un compilador o intérprete permite:

- Desarrollar software más confiable
- Automatizar validaciones
- Detectar errores de manera eficiente

Estos conceptos se utilizan en:

- Compiladores
- APIs
- Validadores de datos
- Sistemas de procesamiento de información, etc.

Lo que ayuda a reducir:

- ⏱️ Tiempos de desarrollo
- ⚠️ Errores humanos
- 💰 Costos operativos en proyectos reales

---

## 📌 ¿Qué hace este proyecto?

El analizador recibe entradas como:

```txt
nombre: documento.pdf;
tipo: pdf;
tamano: 102400;
creado: 2025-05-01 10:00;
autor: IA_Modelo;
etiquetas: [documento,prueba];
```

y realiza automáticamente:

- 🔎 Análisis léxico (reconocimiento de tokens)
- 🧠 Análisis sintáctico (validación de estructura)
- ⚠️ Detección de errores
- 🌳 Generación del árbol sintáctico
- ⚙️ Interpretación básica usando JavaScript

---

## 🛠️ Tecnologías utilizadas

- ANTLR4  
- Node.js  
- JavaScript ES6  
- Visual Studio Code  

---

## 🎯 Resultado

El proyecto demuestra de manera práctica cómo una computadora interpreta un lenguaje estructurado, aplicando conceptos reales utilizados en:

- Compiladores
- Validadores
- Sistemas modernos de procesamiento de información

---

## ▶️ Cómo ejecutar

### VSCode:

1. Instalar ANTLR y Node.js en VSCode
2. Generar parser y lexer
3. Ingresar datos
4. Ejecutar el proyecto
5. Visualización del árbol en VSCode (F5: debug ANTLR)

### Consola/bash:

1. Instalar Java y Node.js
2. Clonar o descargar el proyecto:
```bash
git clone https://github.com/usuario/repositorio
cd repositorio
```
3. Instalar dependencias
```bash
npm install
```
4. Generar el lexer y parser
```bash
java -jar antlr-4.13.2-complete.jar -Dlanguage=JavaScript -visitor Analizador.g4 -o generated
```
5. Ejecutar
```bash
node index.js                    # entrada por defecto (input.txt)
node index.js ej1_corret.txt     # ✅ ejemplo válido
node index.js ej2_corret.txt     # ✅ ejemplo válido
node index.js ej3_incorret.txt   # ❌ error sintáctico
node index.js ej4_incorret.txt   # ❌ error léxico + sintáctico
```

---

<p align="center">
  <img src="https://raw.githubusercontent.com/Arielferm/Analizador/main/images/1.png" width="500"/>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/Arielferm/Analizador/main/images/2.png" width="500"/>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/Arielferm/Analizador/main/images/3.png" width="500"/>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/Arielferm/Analizador/main/images/4.png" width="500"/>
</p>
