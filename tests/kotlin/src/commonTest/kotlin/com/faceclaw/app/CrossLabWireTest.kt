package com.faceclaw.app

import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

/** Synthetic public transport evidence; no radio, user data or vendor firmware. */
class CrossLabWireTest {
    private fun ByteArray.hex(): String = joinToString("") { (it.toInt() and 255).toString(16).padStart(2, '0') }
    private fun packetsJson(packets: List<ByteArray>): String = packets.joinToString(",", "[", "]") { "\"${it.hex()}\"" }

    @Test
    fun writeCrossLabWireVectors() {
        val masks = listOf(3, 3, 1, 1, 2, 2, 3, 3)
        val mtus = listOf(23, 247, 517, 23, 247, 517, 23, 247)
        val transport = CfwTransport(testPlatform())
        try {
            val records = masks.indices.map { i ->
                val body = ByteArray(511 + i * 19) { j -> ((j * 31 + j / 7 + i % 2) and 255).toByte() }
                val stream = (250 + i * 3) and 255
                val mask = masks[i]
                val mtu = mtus[i]
                val raw = CfwTransport.frame(body, stream, mask, mtu)
                val compressed = transport.encode(body, stream, mask, mtu)
                assertTrue(raw.isNotEmpty() && compressed.isNotEmpty())
                assertTrue((raw + compressed).all { it.size <= mtu - 3 })
                assertEquals(stream, raw.first()[2].toInt() and 255)
                """{"mask":$mask,"mtu":$mtu,"stream":$stream,"body":"${body.hex()}","raw":${packetsJson(raw)},"compressed":${packetsJson(compressed)}}"""
            }
            writeRecordingFixture("cross-wire.json", """{"schema":"faceclaw-cross-wire/1","records":[${records.joinToString(",")}]}""")
        } finally {
            transport.close()
        }
    }
}
