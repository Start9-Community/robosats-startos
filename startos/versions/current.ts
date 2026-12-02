import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.8.9:0',
  releaseNotes: {
    en_US:
      'Updates RoboSats to v0.8.9-alpha. This client signs order actions, which coordinators that require signed actions now ask for. Before, taking an order could fail with "This action needs a signature".',
    es_ES:
      'Actualiza RoboSats a v0.8.9-alpha. Este cliente firma las acciones de las órdenes, que ahora exigen los coordinadores que requieren acciones firmadas. Antes, tomar una orden podía fallar con "This action needs a signature".',
    de_DE:
      'Aktualisiert RoboSats auf v0.8.9-alpha. Dieser Client signiert Order-Aktionen, die Koordinatoren mit Signaturpflicht jetzt verlangen. Zuvor konnte das Annehmen einer Order mit „This action needs a signature“ fehlschlagen.',
    pl_PL:
      'Aktualizuje RoboSats do v0.8.9-alpha. Ten klient podpisuje akcje na zleceniach, których wymagają teraz koordynatorzy wymagający podpisów. Wcześniej przyjęcie zlecenia mogło kończyć się błędem „This action needs a signature”.',
    fr_FR:
      'Met à jour RoboSats vers v0.8.9-alpha. Ce client signe les actions sur les ordres, ce que demandent désormais les coordinateurs qui exigent des actions signées. Auparavant, prendre un ordre pouvait échouer avec « This action needs a signature ».',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
