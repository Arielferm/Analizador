// Generated from c:/Users/arfem/Desktop/52855-main/Analizador.g4 by ANTLR 4.13.1
import org.antlr.v4.runtime.tree.ParseTreeListener;

/**
 * This interface defines a complete listener for a parse tree produced by
 * {@link AnalizadorParser}.
 */
public interface AnalizadorListener extends ParseTreeListener {
	/**
	 * Enter a parse tree produced by {@link AnalizadorParser#metadata}.
	 * @param ctx the parse tree
	 */
	void enterMetadata(AnalizadorParser.MetadataContext ctx);
	/**
	 * Exit a parse tree produced by {@link AnalizadorParser#metadata}.
	 * @param ctx the parse tree
	 */
	void exitMetadata(AnalizadorParser.MetadataContext ctx);
	/**
	 * Enter a parse tree produced by {@link AnalizadorParser#campo}.
	 * @param ctx the parse tree
	 */
	void enterCampo(AnalizadorParser.CampoContext ctx);
	/**
	 * Exit a parse tree produced by {@link AnalizadorParser#campo}.
	 * @param ctx the parse tree
	 */
	void exitCampo(AnalizadorParser.CampoContext ctx);
	/**
	 * Enter a parse tree produced by {@link AnalizadorParser#nombreCampo}.
	 * @param ctx the parse tree
	 */
	void enterNombreCampo(AnalizadorParser.NombreCampoContext ctx);
	/**
	 * Exit a parse tree produced by {@link AnalizadorParser#nombreCampo}.
	 * @param ctx the parse tree
	 */
	void exitNombreCampo(AnalizadorParser.NombreCampoContext ctx);
	/**
	 * Enter a parse tree produced by {@link AnalizadorParser#valorCampo}.
	 * @param ctx the parse tree
	 */
	void enterValorCampo(AnalizadorParser.ValorCampoContext ctx);
	/**
	 * Exit a parse tree produced by {@link AnalizadorParser#valorCampo}.
	 * @param ctx the parse tree
	 */
	void exitValorCampo(AnalizadorParser.ValorCampoContext ctx);
	/**
	 * Enter a parse tree produced by {@link AnalizadorParser#listaTextos}.
	 * @param ctx the parse tree
	 */
	void enterListaTextos(AnalizadorParser.ListaTextosContext ctx);
	/**
	 * Exit a parse tree produced by {@link AnalizadorParser#listaTextos}.
	 * @param ctx the parse tree
	 */
	void exitListaTextos(AnalizadorParser.ListaTextosContext ctx);
	/**
	 * Enter a parse tree produced by {@link AnalizadorParser#finCampo}.
	 * @param ctx the parse tree
	 */
	void enterFinCampo(AnalizadorParser.FinCampoContext ctx);
	/**
	 * Exit a parse tree produced by {@link AnalizadorParser#finCampo}.
	 * @param ctx the parse tree
	 */
	void exitFinCampo(AnalizadorParser.FinCampoContext ctx);
}