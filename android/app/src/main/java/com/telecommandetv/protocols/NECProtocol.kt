package com.telecommandetv.protocols

/**
 * Protocole NEC standard
 * Utilisé par : LG, TCL, Philips, Canal+, Xiaomi, Hisense, Sharp
 * Fréquence : 38 kHz
 *
 * Format :
 *   Leader: 9ms burst + 4.5ms espace
 *   Bit 1: 562.5µs burst + 1687.5µs espace
 *   Bit 0: 562.5µs burst + 562.5µs espace
 *   Stop : 562.5µs burst
 *   Total : 32 bits (address + ~address + command + ~command)
 */
object NECProtocol : IrProtocol {
    override val frequency: Int = 38000
    const val FREQUENCY = 38000

    private const val LEADER_BURST = 9000   // 9ms
    private const val LEADER_SPACE = 4500   // 4.5ms
    private const val BIT_BURST = 562       // 562.5µs
    private const val BIT_ONE_SPACE = 1688  // 1687.5µs
    private const val BIT_ZERO_SPACE = 563  // 562.5µs
    private const val STOP_BURST = 562      // 562.5µs
    private const val REPEAT_SPACE = 40000  // 40ms entre répétitions

    /**
     * Encode une commande NEC en tableau de durées µs
     * @param address Adresse appareil (8 bits)
     * @param command Code commande (8 bits)
     */
    override fun encode(address: Int, command: Int): IntArray {
        val pattern = mutableListOf<Int>()

        // Leader
        pattern.add(LEADER_BURST)
        pattern.add(LEADER_SPACE)

        // Address (8 bits LSB first)
        addByte(pattern, address and 0xFF)

        // ~Address (complément)
        addByte(pattern, (address.inv()) and 0xFF)

        // Command (8 bits LSB first)
        addByte(pattern, command and 0xFF)

        // ~Command (complément)
        addByte(pattern, (command.inv()) and 0xFF)

        // Stop bit
        pattern.add(STOP_BURST)

        return pattern.toIntArray()
    }

    /**
     * Encode un octet (8 bits) LSB en premier
     */
    private fun addByte(pattern: MutableList<Int>, byte: Int) {
        for (i in 0..7) {
            pattern.add(BIT_BURST)
            pattern.add(if ((byte shr i) and 1 == 1) BIT_ONE_SPACE else BIT_ZERO_SPACE)
        }
    }

    /**
     * Encode une commande NEC étendu (16 bits adresse)
     */
    fun encodeExtended(address: Int, command: Int): IntArray {
        val pattern = mutableListOf<Int>()

        // Leader
        pattern.add(LEADER_BURST)
        pattern.add(LEADER_SPACE)

        // Address étendu (16 bits LSB first, pas de complément)
        addByte(pattern, address and 0xFF)
        addByte(pattern, (address shr 8) and 0xFF)

        // Command
        addByte(pattern, command and 0xFF)
        addByte(pattern, (command.inv()) and 0xFF)

        // Stop
        pattern.add(STOP_BURST)

        return pattern.toIntArray()
    }
}
