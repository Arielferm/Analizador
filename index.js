// =====================================================================
// Analizador Léxico-Sintáctico-Semántico con ANTLR4 y JavaScript
// Implementa los 4 puntos de la consigna:
//   1. Análisis léxico y sintáctico (con línea y causa de error)
//   2. Tabla de lexemas-tokens
//   3. Árbol de análisis sintáctico (texto)
//   4. Interpretación: traducción a JS y ejecución
//
// MODO MULTI-ARCHIVO:
//   Procesa todos los archivos listados en ARCHIVOS_ENTRADA.
//   Si alguno no existe en el directorio del script, lo informa y
//   continúa con el siguiente.  El fallback de teclado sólo se activa
//   cuando NO queda ningún archivo por leer.
// =====================================================================

import { fileURLToPath } from 'url';
import { dirname, join }  from 'path';
import fs                 from 'fs';
import readline           from 'readline';

import AnalizadorLexer           from './generated/AnalizadorLexer.js';
import AnalizadorParser          from './generated/AnalizadorParser.js';
import CustomAnalizadorVisitor   from './CustomAnalizadorVisitor.js';

import { CharStreams, CommonTokenStream } from 'antlr4';

// ── __dirname equivalente en módulos ES6 ──────────────────────────────
const __filename = fileURLToPath(import.meta.url);
const __dirname  = dirname(__filename);

// ── Separadores visuales ──────────────────────────────────────────────
const SEP  = '═'.repeat(62);
const SEP2 = '─'.repeat(62);

// =====================================================================
// LISTA DE ARCHIVOS A PROCESAR
//   • Orden: input primero, luego los ejemplos numerados.
//   • Agrega o quita nombres aquí para ampliar la suite de pruebas.
// =====================================================================
const ARCHIVOS_ENTRADA = [
    'input.txt',
    'ej1_corret.txt',
    'ej2_corret.txt',
    'ej3_incorret.txt',
    'ej4_incorret.txt',
];

// =====================================================================
// MAIN
// =====================================================================

async function main() {

    // Resolver rutas absolutas y filtrar los que realmente existen
    const rutas = ARCHIVOS_ENTRADA.map(nombre => ({
        nombre,
        ruta: join(__dirname, nombre),
    }));

    const existentes = rutas.filter(({ ruta, nombre }) => {
        if (fs.existsSync(ruta)) return true;
        console.warn(`\n⚠  Archivo no encontrado (se omite): ${nombre}`);
        return false;
    });

    if (existentes.length === 0) {
        // Fallback: ningún archivo disponible → pedir por teclado
        console.warn('\nNingún archivo de entrada encontrado.');
        console.warn('Ingrese la entrada manualmente.\n');
        const input = await leerCadena();
        await analizarEntrada(input, '<stdin>');
        return;
    }

    // Procesar cada archivo en secuencia
    for (const { nombre, ruta } of existentes) {
        const input = fs.readFileSync(ruta, 'utf8');
        await analizarEntrada(input, nombre);
    }

    console.log(`\n${SEP}`);
    console.log(`  Procesamiento completado. ${existentes.length} archivo/s analizados.`);
    console.log(`${SEP}\n`);
}

// =====================================================================
// ANALIZAR UNA ENTRADA (léxico + sintáctico + semántico)
//   Recibe el contenido de texto y un nombre descriptivo para los logs.
// =====================================================================

async function analizarEntrada(input, etiqueta) {

    console.log(`\n${SEP}`);
    console.log(`  ARCHIVO : ${etiqueta}`);
    console.log(SEP);

    // ================================================================
    // PUNTO 1 + 2 : ANÁLISIS LÉXICO
    // ================================================================

    console.log(`\n${SEP2}`);
    console.log('  ANÁLISIS LÉXICO');
    console.log(SEP2);

    const erroresLexer = [];

    const streamTabla = CharStreams.fromString(input);
    const lexerTabla  = new AnalizadorLexer(streamTabla);

    lexerTabla.removeErrorListeners();
    lexerTabla.addErrorListener({
        syntaxError(_rec, _sym, line, column, msg) {
            erroresLexer.push({ line, column, msg });
        }
    });

    const tokens = lexerTabla.getAllTokens();

    if (tokens.length === 0) {
        console.error('  ✗ No se generaron tokens. La entrada está vacía.');
        return;
    }

    // ----------------------------------------------------------------
    // PUNTO 2: TABLA DE LEXEMAS-TOKENS
    // ----------------------------------------------------------------

    console.log('\n  TABLA DE LEXEMAS - TOKENS\n');
    const COL1 = 34, COL2 = 14, COL3 = 5;
    const linTabla = `  +${'-'.repeat(COL1)}+${'-'.repeat(COL2)}+${'-'.repeat(COL3)}+`;

    console.log(linTabla);
    console.log(
        `  | ${'LEXEMA'.padEnd(COL1 - 2)} | ${'TOKEN'.padEnd(COL2 - 2)} | ${'LÍN'.padEnd(COL3 - 2)} |`
    );
    console.log(linTabla);

    for (const token of tokens) {

        const nombreToken =
            AnalizadorLexer.symbolicNames[token.type]
            ?? AnalizadorLexer.literalNames?.[token.type]
            ?? `DESCONOCIDO(${token.type})`;

        const lexema = token.text.replace(/\r/g, '');

        const lex = lexema.length > COL1 - 4
            ? lexema.substring(0, COL1 - 6) + '..'
            : lexema;

        console.log(
            `  | ${lex.padEnd(COL1 - 2)} | ${nombreToken.padEnd(COL2 - 2)} | ${String(token.line).padEnd(COL3 - 2)} |`
        );
    }
    console.log(linTabla);

    if (erroresLexer.length > 0) {
        console.log('\n  Errores léxicos detectados:');
        for (const e of erroresLexer) {
            console.log(`  ✗ Línea ${e.line}:${e.column} → ${e.msg}`);
        }
    }

    // ================================================================
    // PUNTO 1: ANÁLISIS SINTÁCTICO
    
    // ================================================================

    console.log(`\n${SEP2}`);
    console.log('  ANÁLISIS SINTÁCTICO');
    console.log(SEP2);

    const erroresSintax = [];

    const streamParser = CharStreams.fromString(input);
    const lexerParser  = new AnalizadorLexer(streamParser);
    lexerParser.removeErrorListeners();

    const tokenStream = new CommonTokenStream(lexerParser);
    const parser      = new AnalizadorParser(tokenStream);

    parser.removeErrorListeners();
    parser.addErrorListener({
        syntaxError(_rec, _sym, line, column, msg) {
            erroresSintax.push({ line, column, msg });
        }
    });

    const tree = parser.metadata();

    // ================================================================
    // RESULTADO LÉXICO-SINTÁCTICO
    // ================================================================

    const hayErrores = erroresLexer.length > 0 || erroresSintax.length > 0;

    if (hayErrores) {

        console.log('\n  Errores encontrados:\n');

        for (const e of erroresLexer) {
            console.log(`  ✗ [LÉXICO]     Línea ${e.line}:${e.column} → ${e.msg}`);
        }
        for (const e of erroresSintax) {
            console.log(`  ✗ [SINTÁCTICO] Línea ${e.line}:${e.column} → ${e.msg}`);
        }

        const total = erroresLexer.length + erroresSintax.length;
        console.log(`\n  RESULTADO: ✗ ENTRADA INVÁLIDA — ${total} error/es detectado/s.\n`);

        // Los puntos 3 y 4 requieren un árbol válido; no continuar.
        return;
    }

    console.log('\n  RESULTADO: ✓ ENTRADA VÁLIDA — sin errores léxicos ni sintácticos.\n');

    // ================================================================
    // PUNTO 3: ÁRBOL DE ANÁLISIS SINTÁCTICO
    // ================================================================

    console.log(`\n${SEP2}`);
    console.log('  ÁRBOL DE ANÁLISIS SINTÁCTICO');
    console.log(SEP2);

    const cadenaTree = tree.toStringTree(parser.ruleNames);
    console.log(`\n${formatearArbol(cadenaTree)}\n`);

    // ================================================================
    // PUNTO 4: INTERPRETACIÓN — Visitor + Traducción a JS + Ejecución
    // ================================================================

    console.log(`\n${SEP2}`);
    console.log('  SEMÁNTICA — VISITOR');
    console.log(SEP2);

    const visitor = new CustomAnalizadorVisitor();
    visitor.visit(tree);

    // ---- Traducción a código JavaScript ----
    console.log(`\n${SEP2}`);
    console.log('  TRADUCCIÓN A JAVASCRIPT');
    console.log(SEP2);

    console.log('\n' + visitor.getCodigoJS());

    // ---- Ejecución del código generado ----
    console.log(`\n${SEP2}`);
    console.log('  EJECUCIÓN DEL CÓDIGO GENERADO');
    console.log(SEP2);

    visitor.ejecutarJS();
}

// =====================================================================
// FORMATEAR ÁRBOL  (string de ANTLR → texto indentado)
// =====================================================================

function formatearArbol(arbol, indentacion = 2) {

    let resultado = '';
    let nivel     = 0;
    let i         = 0;

    while (i < arbol.length) {

        const ch = arbol[i];

        if (ch === '(') {
            resultado += '\n' + ' '.repeat(indentacion * nivel) + '(';
            nivel++;
            i++;
        } else if (ch === ')') {
            nivel--;
            resultado += ')';
            i++;
        } else if (ch === ' ' && arbol[i + 1] === '(') {
            resultado += '\n' + ' '.repeat(indentacion * nivel);
            i++;
        } else {
            resultado += ch;
            i++;
        }
    }

    return resultado.trim();
}

// =====================================================================
// LEER CADENA POR TECLADO  (fallback cuando no hay archivos)
// =====================================================================

function leerCadena() {

    const rl = readline.createInterface({
        input:  process.stdin,
        output: process.stdout
    });

    return new Promise(resolve => {
        console.log('Ingrese los campos (termine con línea vacía + Enter):\n');
        let acumulado = '';
        rl.on('line', linea => {
            if (linea.trim() === '') {
                rl.close();
                resolve(acumulado);
            } else {
                acumulado += linea + '\n';
            }
        });
    });
}

// Ejecutar
main();
