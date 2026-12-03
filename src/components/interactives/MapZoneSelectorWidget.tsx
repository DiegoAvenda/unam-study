import { For, Show, createEffect, createMemo, createSignal } from 'solid-js';

import type {
  InteractiveWidgetProps,
  MapZone,
  MapZoneSelectorScreenData,
} from '../../types/interactives';
import FeedbackPanel from './FeedbackPanel';
import WidgetFrame from './WidgetFrame';

interface WrongPick {
  zoneId: string;
  name: string;
  feedback: string;
}

export default function MapZoneSelectorWidget(
  props: InteractiveWidgetProps<MapZoneSelectorScreenData>,
) {
  const [selectedZoneId, setSelectedZoneId] = createSignal<string | null>(
    null,
  );
  const [checked, setChecked] = createSignal(false);
  const [attempts, setAttempts] = createSignal(0);
  const [solved, setSolved] = createSignal(false);
  const [wrongPicks, setWrongPicks] = createSignal<WrongPick[]>([]);

  const zoneById = createMemo(
    () => new Map(props.data.zones.map((zone) => [zone.id, zone])),
  );

  const selectedZone = createMemo(() => {
    const id = selectedZoneId();
    return id ? (zoneById().get(id) ?? null) : null;
  });

  const isCorrect = createMemo(() => selectedZone()?.isTarget === true);

  const statusMessage = createMemo(() => {
    const zone = selectedZone();
    if (!zone) return 'Toca una zona del mapa para seleccionarla.';
    if (solved()) return `¡Correcto! ${zone.name} es la zona objetivo.`;
    if (checked()) {
      const feedback =
        zone.feedbackIfWrong ??
        'Revisa la ubicación e inténtalo de nuevo.';
      return feedback.startsWith('Seleccionaste')
        ? feedback
        : `Seleccionaste ${zone.name}. ${feedback}`;
    }
    return props.data.showZoneNamesBeforeAnswer
      ? `Zona seleccionada: ${zone.name}.`
      : 'Zona seleccionada. Confirma cuando estés seguro.';
  });

  createEffect(
    () => props.data,
    () => {
      setSelectedZoneId(null);
      setChecked(false);
      setAttempts(0);
      setSolved(false);
      setWrongPicks([]);
    },
  );

  function selectZone(id: string) {
    if (solved()) return;
    setSelectedZoneId(id);
    setChecked(false);
  }

  function checkLocation() {
    const zone = selectedZone();
    if (!zone || solved()) return;

    const nextAttempts = attempts() + 1;
    setAttempts(nextAttempts);
    setChecked(true);

    if (isCorrect()) {
      setSolved(true);
      props.onComplete({ isCorrect: true, attempts: nextAttempts });
      return;
    }

    const feedback =
      zone.feedbackIfWrong ??
      'La zona seleccionada no es la objetivo. Revisa la ubicación e inténtalo de nuevo.';

    setWrongPicks((previous) =>
      previous.some((pick) => pick.zoneId === zone.id)
        ? previous
        : [...previous, { zoneId: zone.id, name: zone.name, feedback }],
    );
  }

  function zoneFill(zone: MapZone): string {
    if (solved() && zone.isTarget) return '#059669';
    if (checked() && selectedZoneId() === zone.id && !zone.isTarget) {
      return '#DC2626';
    }
    if (selectedZoneId() === zone.id) return '#002B7A';
    return '#DBEAFE';
  }

  function zoneFillOpacity(zone: MapZone): number {
    if (
      selectedZoneId() === zone.id ||
      (solved() && zone.isTarget) ||
      (checked() && selectedZoneId() === zone.id && !zone.isTarget)
    ) {
      return 0.85;
    }
    return 0.45;
  }

  function zoneStroke(zone: MapZone): string {
    if (solved() && zone.isTarget) return '#047857';
    if (checked() && selectedZoneId() === zone.id && !zone.isTarget) {
      return '#B91C1C';
    }
    if (selectedZoneId() === zone.id) return '#001A4D';
    return '#94A3B8';
  }

  function zoneStrokeWidth(zone: MapZone): number {
    if (
      selectedZoneId() === zone.id ||
      (solved() && zone.isTarget) ||
      (checked() && selectedZoneId() === zone.id && !zone.isTarget)
    ) {
      return 2.6;
    }
    return 1.8;
  }

  function zoneLabelColor(zone: MapZone): string {
    if (
      selectedZoneId() === zone.id ||
      (solved() && zone.isTarget) ||
      (checked() && selectedZoneId() === zone.id && !zone.isTarget)
    ) {
      return '#FFFFFF';
    }
    return '#002B7A';
  }

  function shouldShowZoneLabel(zone: MapZone): boolean {
    if (props.data.showZoneNamesBeforeAnswer) return true;
    if (solved()) return true;
    return checked() && selectedZoneId() === zone.id;
  }

  function zoneAriaLabel(zone: MapZone, index: number): string {
    if (
      props.data.showZoneNamesBeforeAnswer ||
      solved() ||
      (checked() && selectedZoneId() === zone.id)
    ) {
      return `Zona ${zone.name}`;
    }
    return `Zona ${index + 1} sin nombre`;
  }

  return (
    <WidgetFrame
      instruction={props.data.instruction}
      contextLabel={props.data.contextLabel}
      footer={
        <>
          <p class="text-[11px] text-slate-500">
            Intento {attempts()} ·{' '}
            {selectedZoneId() ? 'Zona elegida' : 'Sin selección'}
          </p>
          <button
            type="button"
            class="btn-primary btn-sm"
            disabled={!selectedZoneId() || solved()}
            onClick={checkLocation}
          >
            {solved()
              ? '¡Completado!'
              : checked()
                ? 'Confirmar de nuevo'
                : 'Confirmar ubicación'}
          </button>
        </>
      }
    >
      <div
        class="mb-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold leading-5 text-slate-600"
        role="status"
        aria-live="polite"
      >
        {statusMessage()}
      </div>

      <div class="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
        <svg
          viewBox={props.data.viewBox}
          preserveAspectRatio="xMidYMid meet"
          class="h-auto w-full touch-manipulation"
          role="group"
          aria-label={props.data.instruction}
        >
          <For each={props.data.backdropPaths ?? []}>
            {(backdrop) => (
              <path
                d={backdrop.d}
                fill="#FFFFFF"
                stroke="#94A3B8"
                stroke-width="1.5"
                stroke-linejoin="round"
                pointer-events="none"
              >
                <Show when={backdrop.label}>
                  <title>{backdrop.label}</title>
                </Show>
              </path>
            )}
          </For>

          <For each={props.data.zones}>
            {(zone, index) => (
              <path
                d={zone.svgPath}
                fill={zoneFill(zone)}
                fill-opacity={zoneFillOpacity(zone)}
                stroke={zoneStroke(zone)}
                stroke-width={zoneStrokeWidth(zone)}
                stroke-linejoin="round"
                class="cursor-pointer transition-opacity duration-150 hover:opacity-90 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                tabindex="0"
                role="button"
                aria-label={zoneAriaLabel(zone, index())}
                aria-pressed={
                  selectedZoneId() === zone.id ? 'true' : 'false'
                }
                onClick={() => selectZone(zone.id)}
                onKeyDown={(keyEvent) => {
                  if (
                    keyEvent.key === 'Enter' ||
                    keyEvent.key === ' '
                  ) {
                    keyEvent.preventDefault();
                    selectZone(zone.id);
                  }
                }}
              >
                <Show when={shouldShowZoneLabel(zone)}>
                  <title>{zone.name}</title>
                </Show>
              </path>
            )}
          </For>

          <For each={props.data.zones}>
            {(zone) => (
              <Show when={shouldShowZoneLabel(zone)}>
                <text
                  x={zone.labelCoords.x}
                  y={zone.labelCoords.y}
                  text-anchor="middle"
                  dominant-baseline="middle"
                  font-size="13"
                  font-weight="700"
                  fill={zoneLabelColor(zone)}
                  pointer-events="none"
                  class="select-none"
                >
                  {zone.name}
                </text>
              </Show>
            )}
          </For>
        </svg>
      </div>

      <Show when={wrongPicks().length > 0 && !solved()}>
        <FeedbackPanel tone="wrong" title="Diagnóstico de ubicación">
          <ul class="space-y-2">
            <For each={wrongPicks()}>
              {(pick) => (
                <li>
                  <strong class="font-bold">«{pick.name}»:</strong>{' '}
                  {pick.feedback}
                </li>
              )}
            </For>
          </ul>
        </FeedbackPanel>
      </Show>

      <Show when={solved()}>
        <FeedbackPanel tone="correct" title="¡Ubicación correcta!">
          <p>{props.data.successExplanation}</p>
        </FeedbackPanel>
      </Show>
    </WidgetFrame>
  );
}
