package com.telecommandetv.protocols

/**
 * Interface commune pour tous les protocoles IR
 */
interface IrProtocol {
    val frequency: Int
    fun encode(address: Int, command: Int): IntArray
}
