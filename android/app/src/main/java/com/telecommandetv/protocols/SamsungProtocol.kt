package com.telecommandetv.protocols

/**
 * Protocole Samsung (variante NEC avec adresse 16 bits)
 * Fréquence : 38 kHz
 *
 * Format :
 *   Leader: 4.5ms burst + 4.5ms espace
 *   Bit 1: 560µs burst + 1600µs espace
 *   Bit 0: 560µs burst + 560µs espace
 *   Stop : 560µs burst
 *   Total : 32 bits (address[16] + command[8] + ~command[8])
 */
object SamsungProtocol : IrProtocol {
    override val frequency: Int = 38000
    const val FREQUENCY = 38000

    private const val LEADER_BURST = 4500   // 4.5ms
    private const val LEADER_SPACE = 4500   // 4.5ms
    private const val BIT_BURST = 560       // 560µs
    private const val BIT_ONE_SPACE = 1600  // 1600µs
    private const val BIT_ZERO_SPACE = 560  // 560µs
    private const val STOP_BURST = 560      // 560µs

    /**
     * Encode une commande Samsung
     * @param address Adresse appareil (8 ou 16 bits)
     * @param command Code commande (8 bits)
     */
    override fun encode(address: Int, command: Int): IntArray {
        val pattern = mutableListOf<Int>()

        // Leader Samsung (différent du NEC)
        pattern.add(LEADER_BURST)
        pattern.add(LEADER_SPACE)

        // Address (8 bits) — Samsung répète l'adresse
        addByte(pattern, address and 0xFF)
        addByte(pattern, address and 0xFF) // répétition de l'adresse

        // Command (8 bits)
        addByte(pattern, command and 0xFF)

        // ~Command (complément)
        addByte(pattern, (command.inv()) and 0xFF)

        // Stop bit
        pattern.add(STOP_BURST)

        return pattern.toIntArray()
    }

    /**
     * Encode Samsung 32 bits avec adresse 16 bits
     */
    fun encode32(address: Int, command: Int): IntArray {
        val pattern = mutableListOf<Int>()

        pattern.add(LEADER_BURST)
        pattern.add(LEADER_SPACE)

        // Address 16 bits
        addByte(pattern, address and 0xFF)
        addByte(pattern, (address shr 8) and 0xFF)

        // Command + ~Command
        addByte(pattern, command and 0xFF)
        addByte(pattern, (command.inv()) and 0xFF)

        pattern.add(STOP_BURST)

        return pattern.toIntArray()
    }

    private fun addByte(pattern: MutableList<Int>, byte: Int) {
        for (i in 0..7) {
            pattern.add(BIT_BURST)
            pattern.add(if ((byte shr i) and 1 == 1) BIT_ONE_SPACE else BIT_ZERO_SPACE)
        }
    }
}
