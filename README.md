# 402Street — Node One Firmware API

Manages device communication for **Node One** — the hardware unit that bridges street-level commerce and the blockchain.

---

## Overview

This API enables:
- Device registration and authentication
- Secure QR code generation and updates
- Access control (lock/unlock actions)
- Data synchronization with backend-gateway

The firmware runs on an ESP32/ARM-based system and communicates with the backend via HTTPS and MQTT.

---

## Endpoints

### `POST /device/register`
Registers a new device in the network.

**Body:**
```json
{
  "device_id": "node_402_001",
  "firmware": "v1.0.0",
  "public_key": "0xABCDEF..."
}
```
**Response:**
```json
{
  "ok": true,
  "message": "device registered",
  "assigned_token": "x402-9f2a..."
}
```
POST /device/sync

Synchronizes QR code and status with backend.

**Body:**
```json
{
  "device_id": "node_402_001",
  "status": "online",
  "battery": 92
}
```
**Response:**
```json
{ "ok": true, "message": "synced" }
```
POST /access/unlock

Triggered when payment verification succeeds on the Solana Verifier.

**Body:**
```json
{
  "device_id": "node_402_001",
  "tx_ref": "abc123",
  "verified": true
}
```
**Response:**
```json
{ "ok": true, "action": "unlock" }
```
**Setup**
```bash
cp .env.example .env
npm install
npm run dev
```
**Environment variables:**
```bash
API_KEY=
BACKEND_URL=https://api.402-street.com
MQTT_BROKER=mqtts://broker.402-street.com
```

**Notes**

Built for embedded Node.js runtime or low-level ESP32 C++ bridge.

Communicates with [402Street Backend Gateway](https://github.com/402street/backend-gateway)

Compatible with [Solana Verifier](https://github.com/402street/solana-verifier)

**Links**

[Website](https://402-street.com/)
[GitHub](https://github.com/402street)
[Twitter](https://x.com/402street)
