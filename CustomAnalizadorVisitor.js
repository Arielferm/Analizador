import AnalizadorVisitor from './generated/AnalizadorVisitor.js';

// =====================================================================
// CustomAnalizadorVisitor
// Recorre el árbol sintáctico concreto e implementa la SEMÁNTICA:
//   1. Extrae cada campo y su valor tipado
//   2. Construye el objeto JS equivalente (interpretación)
//   3. Genera el código fuente JS traducido 
// =====================================================================

class CustomAnalizadorVisitor extends AnalizadorVisitor {

    constructor() {
        super();

        // Objeto con todos los campos extraídos (semántica)
        this.campos = {};

        // Líneas de código JS generadas para la traducción
        this._lineasJS = [];
    }

    // =========================================
    // metadata : campo* EOF ;
    // =========================================

    visitMetadata(ctx) {

        console.log('\n--- Procesando metadata (Visitor) ---\n');

        // Visitar todos los campos hijos
        this.visitChildren(ctx);

        // Una vez visitados todos los campos, generar la traducción JS
        this._generarCodigoJS();

        return this.campos;
    }

    // =========================================
    // campo : nombreCampo COLON valorCampo finCampo ;
    // =========================================

    visitCampo(ctx) {

        const nombre = ctx.nombreCampo().getText();
        const valor  = this.visit(ctx.valorCampo());

        // Guardar en la estructura de campos
        this.campos[nombre] = valor;

        // Mostrar cada campo detectado
        console.log(`  Campo → ${nombre}: ${JSON.stringify(valor)}`);

        return valor;
    }

    // =========================================
    // valorCampo : TEXTO | NUMERO | FECHA | listaTextos ;
    // =========================================

    visitValorCampo(ctx) {

        if (ctx.TEXTO()) {
            // Valor de tipo texto → string JS
            return ctx.TEXTO().getText();
        }

        if (ctx.NUMERO()) {
            // Valor de tipo número → number JS
            return Number(ctx.NUMERO().getText());
        }

        if (ctx.FECHA()) {
            // Valor de tipo fecha → string JS (se conserva como string)
            return ctx.FECHA().getText();
        }

        if (ctx.listaTextos()) {
            // Valor de tipo lista → array JS
            return this.visit(ctx.listaTextos());
        }

        return null;
    }

    // =========================================
    // listaTextos : LBRACK TEXTO (COMMA TEXTO)* RBRACK ;
    // =========================================

    visitListaTextos(ctx) {

        const lista = [];

        for (const texto of ctx.TEXTO()) {
            lista.push(texto.getText());
        }

        return lista;
    }

    // =========================================
    // GENERACIÓN DE CÓDIGO JS (Interpretación)
    // Traduce el objeto extraído a código JavaScript
    // ejecutable
    // =========================================

    _generarCodigoJS() {

        const lineas = [];

        lineas.push('// ============================================');
        lineas.push('// Código JavaScript generado por el intérprete');
        lineas.push('// ============================================');
        lineas.push('');
        lineas.push('const archivoMetadata = {');

        const entradas = Object.entries(this.campos);

        entradas.forEach(([nombre, valor], i) => {

            const coma   = i < entradas.length - 1 ? ',' : '';
            const valorJS = this._valorAJS(valor);

            lineas.push(`    ${nombre}: ${valorJS}${coma}`);
        });

        lineas.push('};');
        lineas.push('');
        lineas.push('// Mostrar el objeto completo');
        lineas.push('console.log(archivoMetadata);');
        lineas.push('');
        lineas.push('// Mostrar cada campo individualmente');

        for (const [nombre] of Object.entries(this.campos)) {
            lineas.push(
                `console.log('${nombre}:', archivoMetadata.${nombre});`
            );
        }

        this._lineasJS = lineas;
    }

    // Convierte un valor JS a su representación como código fuente JS
    _valorAJS(valor) {

        if (Array.isArray(valor)) {
            const items = valor.map(v => `'${v}'`).join(', ');
            return `[${items}]`;
        }

        if (typeof valor === 'number') {
            return String(valor);
        }

        // string (TEXTO o FECHA)
        return `'${valor}'`;
    }

    // =========================================
    // Accesores para que index.js pueda obtener
    // el código generado y ejecutarlo
    // =========================================

    getCodigoJS() {
        return this._lineasJS.join('\n');
    }

    ejecutarJS() {
        // Evalúa el objeto generado usando el mismo motor V8
        // (ejecuta el código traducido como lo haría un intérprete básico)
        try {
            const codigoEjecutable = `
                const archivoMetadata = ${JSON.stringify(this.campos, null, 4)};
                console.log('\\n--- Ejecución del código JavaScript generado ---\\n');
                console.log('Objeto completo:');
                console.log(archivoMetadata);
                console.log('\\nCampos individuales:');
                for (const [k, v] of Object.entries(archivoMetadata)) {
                    console.log('  ' + k + ':', v);
                }
            `;
            // eslint-disable-next-line no-eval
            eval(codigoEjecutable);
        } catch (err) {
            console.error('Error al ejecutar el código generado:', err.message);
        }
    }
}

export default CustomAnalizadorVisitor;
