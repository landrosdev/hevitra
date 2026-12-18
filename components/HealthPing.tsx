"use client";

import { useEffect } from "react";
import { getHealth } from "../lib/api";

export default function HealthPing() {
  useEffect(() => {
    void getHealth().catch(() => {
      /* l'accueil reste disponible si l'API met du temps à se réveiller */
    });
  }, []);

  return null;
}
