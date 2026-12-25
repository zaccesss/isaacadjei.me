"use client"

import dynamic from "next/dynamic"

export const ZacessStudio = dynamic(() => import("./zacess/Studio"))
export const HardwareModels = dynamic(() => import("./HardwareModels"))
export const FrequencyResponse = dynamic(() => import("./FrequencyResponse"))
export const LiftSimulation = dynamic(() => import("./simulation/LiftSimulation"))
export const MillSimulation = dynamic(() => import("./simulation/MillSimulation"))
