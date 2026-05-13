package com.telecommandetv.protocols

/**
 * Protocole Sony SIRC (Serial Infrared Remote Control)
 * Fréquence : 40 kHz
 *
 * Formats disponibles : SIRC-12, SIRC-15, SIRC-20
 * Format SIRC-12 (le plus courant) :
 *   Leader: 2400µs burst + 600µs espace
 *   Bit 1 : 1200µs burst + 600µs espace
 *   Bit 0 : 600µs burst + 600µs espace
 *   Envoyé 3 fois minimum (Sony exige répétition)
 */
object SonyProtocol : IrProtocol {
    override val frequency: Int = 40000
    const val FREQUENCY = 40000

    private const val LEADER_BURST = 2400   // 2.4ms
    private const val LEADER_SPACE = 600    // 600µs
    private const val BIT_ONE_BURST = 1200  // 1.2ms
    private const val BIT_ZERO_BURST = 600  // 600µs
    private const val BIT_SPACE = 600       // 600µs entre bits
    private const val FRAME_PAUSE = 25000   // 25ms entre les 3 répétitions

    /**
     * Encode une commande Sony SIRC
     * @param address Adresse appareil
     * @param command Code commande
     * @param bits Nombre de bits: 12, 15 ou 20
     */
    override fun encode(address: Int, command: Int): IntArray = encode(address, command, 12)

    fun encode(address: Int, command: Int, bits: Int): IntArray {
        val pattern = mutableListOf<Int>()

        // Sony nécessite 3 répétitions
        repeat(3) { repetition ->
            // Leader
            pattern.add(LEADER_BURST)
            pattern.add(LEADER_SPACE)

            when (bits) {
                12 -> {
                    // 7 bits commande + 5 bits adresse
                    addBits(pattern, command, 7)
                    addBits(pattern, address, 5)
                }
                15 -> {
                    // 7 bits commande + 8 bits adresse
                    addBits(pattern, command, 7)
                    addBits(pattern, address, 8)
                }
                20 -> {
                    // 7 bits commande + 5 bits adresse + 8 bits extension
                    addBits(pattern, command, 7)
                    addBits(pattern, address, 5)
                    addBits(pattern, (address shr 5), 8)
                }
                else -> {
                    addBits(pattern, command, 7)
                    addBits(pattern, address, 5)
                }
            }

            // Pause entre répétitions (sauf la dernière)
            if (repetition < 2) {
                pattern.add(FRAME_PAUSE)
            }
        }

        return pattern.toIntArray()
    }

    /**
     * Ajoute n bits LSB en premier dans le pattern
     */
    private fun addBits(pattern: MutableList<Int>, value: Int, count: Int) {
        for (i in 0 until count) {
            val bit = (value shr i) and 1
            pattern.add(if (bit == 1) BIT_ONE_BURST else BIT_ZERO_BURST)
            pattern.add(BIT_SPACE)
        }
    }
}
