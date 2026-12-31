package geometricaluniverse.storage

import kotlinx.browser.document
import kotlinx.browser.window

fun installCacheTestButton() {
    val button = document.createElement("button").apply {
        textContent = "Create cache test file DEBUG V2"
    }

    button.addEventListener("click") { _ ->
        createTestFile()
    }

    document.body?.appendChild(button)
}

private fun createTestFile() {
    val browserWindow = window.asDynamic()

    val json = """
        {
            "message": "TurtleEngine cache works!",
            "generator": "circles6",
            "createdAt": "${kotlin.js.Date().toISOString()}"
        }
    """.trimIndent()

    try {
        browserWindow
            .showDirectoryPicker(
                js("({ mode: 'readwrite' })")
            )
            .then { directory: dynamic ->

                println("Selected directory: ${directory.name}")

                directory.getDirectoryHandle(
                    "__TurtleEngineCache__",
                    js("({ create: true })")
                )
            }
            .then { cacheDirectory: dynamic ->

                println("Cache directory created: ${cacheDirectory.name}")

                cacheDirectory.getFileHandle(
                    "test.json",
                    js("({ create: true })")
                )
            }
            .then { fileHandle: dynamic ->

                println("File handle created: ${fileHandle.name}")

                fileHandle.createWritable()
            }
            .then { writable: dynamic ->

                println("Writing JSON...")

                writable.write(json).then { _: dynamic ->
                    writable.close()
                }
            }
            .then(
                { _: dynamic ->
                    println("=== CACHE SUCCESS V2 ===")
                },
                { error: dynamic ->
                    println("=== ASYNCHRONOUS ERROR V2 ===")
                    println("Error name: ${error.name}")
                    println("Error message: ${error.message}")
                    println("Error stack: ${error.stack}")
                }
            )

    } catch (error: dynamic) {
        println("=== SYNCHRONOUS ERROR V2 ===")
        println("Error name: ${error.name}")
        println("Error message: ${error.message}")
    }
}