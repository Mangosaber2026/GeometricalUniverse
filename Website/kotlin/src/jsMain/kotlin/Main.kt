import kotlinx.browser.document
import geometricaluniverse.mathematics.Vector2D
import geometricaluniverse.storage.installCacheTestButton


fun createParagraph(text: String) = 
    document.createElement("p").apply { 
        textContent = text
    }


fun main() {
    val heading = document.createElement("h1").apply {
        textContent = "Welcome to GeometricalUniverse!"
    }

    val position = Vector2D(100.0, 200.0)
    val position2 = Vector2D(10.0, 50.0)

    val paragraph = createParagraph(
        "Vector position: (${position.x}, ${position.y})"
        )
    
    val secondVector = createParagraph(
        "Second vector position: (${position2.x}, ${position2.y})"
    )
    
    val addedVec = position + position2
    
    val addedVectors = createParagraph(
        "Added vectors = (${addedVec.x}, ${addedVec.y})"
    )
    
    val subbedVec = position - position2
    
    val subtractedVectors = createParagraph(
        "Subtracted vectors = (${subbedVec.x}, ${subbedVec.y})"
    )

    val dotVec = position * position2
    
    val dottedVectors = createParagraph(
        "Multiplied vectors: $dotVec"
    )
    
    val scaleVec = position * 3.0
    
    val scaledFirstVector = createParagraph(
        "First scaled vector: (${scaleVec.x}, ${scaleVec.y})"
    )
    
    val elements = listOf(
        heading,
        paragraph,
        secondVector,
        addedVectors,
        subtractedVectors,
        dottedVectors,
        scaledFirstVector
    )
    
    for (element in elements) document.body?.appendChild(element)
    
    installCacheTestButton()
}