grammar Analizador;

// =========================================
// REGLAS SINTÁCTICAS (Parser)
// =========================================

metadata
    : campo* EOF
    ;

campo
    : nombreCampo COLON valorCampo finCampo
    ;

nombreCampo
    : NOMBRE
    | TIPO
    | TAMANIO
    | CREADO
    | MODIFICADO
    | AUTOR
    | DESCRIPCION
    | ETIQUETAS
    ;

valorCampo
    : TEXTO
    | NUMERO
    | FECHA
    | listaTextos
    ;

listaTextos
    : LBRACK TEXTO (COMMA TEXTO)* RBRACK
    ;

finCampo
    : SEMI
    ;

// =========================================
// TOKENS — palabras clave (nombre de campo)
// =========================================

NOMBRE      : 'nombre';
TIPO        : 'tipo';
TAMANIO     : 'tamano';
CREADO      : 'creado';
MODIFICADO  : 'modificado';
AUTOR       : 'autor';
DESCRIPCION : 'descripcion';
ETIQUETAS   : 'etiquetas';

// =========================================
// TOKENS — puntuación (antes anónimos → UNKNOWN)
// =========================================

COLON  : ':';
SEMI   : ';';
LBRACK : '[';
RBRACK : ']';
COMMA  : ',';

// =========================================
// TOKEN FECHA  YYYY-MM-DD [HH:MM[:SS]]
// =========================================

FECHA
    : DIGITO DIGITO DIGITO DIGITO
      '-' DIGITO DIGITO
      '-' DIGITO DIGITO
      (
          ' ' DIGITO DIGITO ':' DIGITO DIGITO
          ( ':' DIGITO DIGITO )?
      )?
    ;

// =========================================
// TOKEN NUMERO
// =========================================

NUMERO : DIGITO+ ;

// =========================================
// TOKEN TEXTO  (ASCII: letras, dígitos, _ - .)
// Los caracteres con tilde (á é ú ñ) NO están permitidos.
// Eso es intencional: ej4_incorret.txt debe fallar por tenerlos.
// =========================================

TEXTO : (LETRA | DIGITO | '_' | '-' | '.')+ ;

// =========================================
// FRAGMENTOS
// =========================================

fragment LETRA  : [a-zA-Z] ;
fragment DIGITO : [0-9]    ;

// =========================================
// ESPACIOS Y SALTOS DE LÍNEA → ignorar
// =========================================

WS : [ \t\r\n]+ -> skip ;
