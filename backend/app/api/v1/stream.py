import asyncio
import json
from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from app.services.telemetry import telemetry_service

router = APIRouter(prefix="", tags=["Stream"])

@router.websocket("/stream")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            # Broadcast simulated sensor stream updates every 2 seconds
            soil_reading = telemetry_service.generate_sensor_stream("S-101", 86.0, "SOIL_MOISTURE")
            rain_reading = telemetry_service.generate_sensor_stream("RG-302", 54.5, "RAIN_GAUGE")
            river_reading = telemetry_service.generate_sensor_stream("WL-201", 4.2, "WATER_LEVEL")

            payload = {
                "type": "TELEMETRY_UPDATE",
                "data": [soil_reading, rain_reading, river_reading]
            }
            await websocket.send_text(json.dumps(payload))
            await asyncio.sleep(2.0)
    except WebSocketDisconnect:
        print("[WebSocket] Client disconnected")
