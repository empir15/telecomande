package com.telecommandetv.ir

import android.content.Context
import android.hardware.ConsumerIrManager
import android.os.Build
import com.facebook.react.bridge.*
import com.facebook.react.modules.core.DeviceEventManagerModule
import com.telecommandetv.protocols.NECProtocol
import com.telecommandetv.protocols.SamsungProtocol
import com.telecommandetv.protocols.SonyProtocol

class IrModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    private val irManager: ConsumerIrManager? by lazy {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.KITKAT) {
            reactContext.getSystemService(Context.CONSUMER_IR_SERVICE) as? ConsumerIrManager
        } else null
    }

    override fun getName(): String = "IrModule"

    /**
     * Vérifie si le téléphone possède un émetteur IR
     */
    @ReactMethod
    fun hasIrEmitter(promise: Promise) {
        try {
            val hasIr = irManager?.hasIrEmitter() ?: false
            promise.resolve(hasIr)
        } catch (e: Exception) {
            promise.reject("IR_ERROR", "Impossible de vérifier l'émetteur IR: ${e.message}", e)
        }
    }

    /**
     * Obtenir les fréquences IR supportées par l'appareil
     */
    @ReactMethod
    fun getCarrierFrequencies(promise: Promise) {
        try {
            val manager = irManager
            if (manager == null || !manager.hasIrEmitter()) {
                promise.reject("NO_IR", "Aucun émetteur IR détecté sur cet appareil")
                return
            }
            val frequencies = manager.carrierFrequencies
            val result = WritableNativeArray()
            frequencies?.forEach { range ->
                val rangeMap = WritableNativeMap()
                rangeMap.putInt("minFrequency", range.minFrequency)
                rangeMap.putInt("maxFrequency", range.maxFrequency)
                result.pushMap(rangeMap)
            }
            promise.resolve(result)
        } catch (e: Exception) {
            promise.reject("IR_ERROR", e.message, e)
        }
    }

    /**
     * Envoyer un signal IR brut avec fréquence et pattern personnalisés
     */
    @ReactMethod
    fun transmitIr(frequency: Int, pattern: ReadableArray, promise: Promise) {
        try {
            val manager = irManager
            if (manager == null || !manager.hasIrEmitter()) {
                promise.reject("NO_IR", "Aucun émetteur IR disponible")
                return
            }
            val patternArray = IntArray(pattern.size()) { pattern.getInt(it) }
            manager.transmit(frequency, patternArray)
            promise.resolve(true)
        } catch (e: Exception) {
            promise.reject("IR_TRANSMIT_ERROR", "Erreur d'émission IR: ${e.message}", e)
        }
    }

    /**
     * Envoyer une commande IR avec protocole Samsung
     * @param address Adresse de l'appareil (device address)
     * @param command Code de commande
     */
    @ReactMethod
    fun sendSamsungCommand(address: Int, command: Int, promise: Promise) {
        try {
            val manager = irManager
            if (manager == null || !manager.hasIrEmitter()) {
                promise.reject("NO_IR", "Aucun émetteur IR disponible")
                return
            }
            val pattern = SamsungProtocol.encode(address, command)
            manager.transmit(SamsungProtocol.FREQUENCY, pattern)
            promise.resolve(true)
        } catch (e: Exception) {
            promise.reject("IR_ERROR", "Erreur Samsung IR: ${e.message}", e)
        }
    }

    /**
     * Envoyer une commande IR avec protocole NEC (LG, TCL, Philips, etc.)
     */
    @ReactMethod
    fun sendNECCommand(address: Int, command: Int, promise: Promise) {
        try {
            val manager = irManager
            if (manager == null || !manager.hasIrEmitter()) {
                promise.reject("NO_IR", "Aucun émetteur IR disponible")
                return
            }
            val pattern = NECProtocol.encode(address, command)
            manager.transmit(NECProtocol.FREQUENCY, pattern)
            promise.resolve(true)
        } catch (e: Exception) {
            promise.reject("IR_ERROR", "Erreur NEC IR: ${e.message}", e)
        }
    }

    /**
     * Envoyer une commande IR avec protocole Sony SIRC
     */
    @ReactMethod
    fun sendSonyCommand(address: Int, command: Int, bits: Int, promise: Promise) {
        try {
            val manager = irManager
            if (manager == null || !manager.hasIrEmitter()) {
                promise.reject("NO_IR", "Aucun émetteur IR disponible")
                return
            }
            val pattern = SonyProtocol.encode(address, command, bits)
            manager.transmit(SonyProtocol.FREQUENCY, pattern)
            promise.resolve(true)
        } catch (e: Exception) {
            promise.reject("IR_ERROR", "Erreur Sony SIRC: ${e.message}", e)
        }
    }

    /**
     * Envoyer une commande par protocole générique (nom du protocole + paramètres)
     */
    @ReactMethod
    fun sendCommand(protocol: String, address: Int, command: Int, promise: Promise) {
        try {
            val manager = irManager
            if (manager == null || !manager.hasIrEmitter()) {
                promise.reject("NO_IR", "Aucun émetteur IR disponible")
                return
            }
            val (frequency, pattern) = when (protocol.uppercase()) {
                "SAMSUNG" -> Pair(SamsungProtocol.FREQUENCY, SamsungProtocol.encode(address, command))
                "NEC", "LG", "TCL", "PHILIPS", "CANAL", "XIAOMI" ->
                    Pair(NECProtocol.FREQUENCY, NECProtocol.encode(address, command))
                "SONY" -> Pair(SonyProtocol.FREQUENCY, SonyProtocol.encode(address, command, 12))
                "SONY20" -> Pair(SonyProtocol.FREQUENCY, SonyProtocol.encode(address, command, 20))
                else -> Pair(NECProtocol.FREQUENCY, NECProtocol.encode(address, command))
            }
            manager.transmit(frequency, pattern)
            promise.resolve(true)
        } catch (e: Exception) {
            promise.reject("IR_ERROR", "Erreur d'envoi IR: ${e.message}", e)
        }
    }

    /**
     * Envoyer un signal IR répété (ex: hold volume)
     */
    @ReactMethod
    fun sendRepeatedCommand(protocol: String, address: Int, command: Int, repeatCount: Int, promise: Promise) {
        try {
            val manager = irManager
            if (manager == null || !manager.hasIrEmitter()) {
                promise.reject("NO_IR", "Aucun émetteur IR disponible")
                return
            }
            val (frequency, pattern) = when (protocol.uppercase()) {
                "SAMSUNG" -> Pair(SamsungProtocol.FREQUENCY, SamsungProtocol.encode(address, command))
                "SONY" -> Pair(SonyProtocol.FREQUENCY, SonyProtocol.encode(address, command, 12))
                else -> Pair(NECProtocol.FREQUENCY, NECProtocol.encode(address, command))
            }
            // Répéter le signal avec pause entre chaque
            val fullPattern = mutableListOf<Int>()
            repeat(repeatCount.coerceIn(1, 5)) { i ->
                fullPattern.addAll(pattern.toList())
                if (i < repeatCount - 1) {
                    fullPattern.add(40000) // Pause 40ms entre répétitions
                }
            }
            manager.transmit(frequency, fullPattern.toIntArray())
            promise.resolve(true)
        } catch (e: Exception) {
            promise.reject("IR_ERROR", "Erreur répétition IR: ${e.message}", e)
        }
    }

    private fun sendEvent(eventName: String, params: WritableMap?) {
        reactApplicationContext
            .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
            .emit(eventName, params)
    }
}
